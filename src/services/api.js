// Phase 6: same-origin API client. Access token lives in memory only
// (never localStorage); refresh token is the httpOnly cookie set by
// /api/auth. Relative /api works on Vercel (function) and via the
// Vite dev proxy if configured.
let accessToken = null;
let refreshPromise = null;

export class ApiError extends Error {
  constructor(message, status, { code, details, requestId, currentVersion } = {}) {
    super(message);
    this.status = status;
    this.code = code;
    this.details = details;
    this.requestId = requestId;
    this.currentVersion = currentVersion;
  }
}
export const setAccessToken = (t) => { accessToken = t; };
export const clearAccessToken = () => { accessToken = null; };

async function raw(path, options = {}) {
  const { timeoutMs, ...init } = options;
  const controller = timeoutMs ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  let res;
  try {
    res = await fetch(`/api${path}`, {
      credentials: 'include',
      ...init,
      signal: controller ? controller.signal : init.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...(init.headers || {}),
      },
    });
  } catch (err) {
    if (err?.name === 'AbortError') {
      throw new ApiError('The request timed out. Check your connection and try again.', 0, { code: 'TIMEOUT' });
    }
    throw new ApiError('Network problem — check your connection and try again.', 0, { code: 'NETWORK' });
  } finally { if (timer) clearTimeout(timer); }
  const body = await res.json().catch(() => null);
  if (!res.ok || !body?.success) {
    const error = body?.error || {};
    throw new ApiError(
      error.message || `Request failed (${res.status}). Please try again.`,
      res.status,
      { code: error.code, details: error.details, requestId: error.requestId, currentVersion: error.currentVersion },
    );
  }
  return body.data;
}

// Single-flight refresh: concurrent 401s share one /auth/refresh call
// (rotating tokens must never be redeemed twice in parallel).
export function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = raw('/auth/refresh', { method: 'POST' })
      .then((data) => { setAccessToken(data.accessToken); return data; })
      .catch((err) => { clearAccessToken(); throw err; })
      .finally(() => { refreshPromise = null; });
  }
  return refreshPromise;
}

async function request(path, options = {}, retry = true) {
  try { return await raw(path, options); }
  catch (err) {
    if (retry && err.status === 401 && !path.startsWith('/auth/')) {
      try {
        await refreshSession();
      } catch {
        throw new ApiError('Your session expired. Please sign in again — your edits on this screen are kept.', 401, { code: 'SESSION_EXPIRED' });
      }
      return request(path, options, false);
    }
    throw err;
  }
}

export async function login(email, password) {
  const data = await raw('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
  setAccessToken(data.accessToken);
  return data.admin;
}
export async function logout() {
  try { await raw('/auth/logout', { method: 'POST' }); }
  finally { clearAccessToken(); }
}
export const getAllContent = (timeoutMs = 3000) => request('/content', { timeoutMs });
// Dashboard loads must never be stale: bypass HTTP cache entirely.
export const getSection = (section) => request(`/content/${section}`, { cache: 'no-store' });
export const putSection = (section, data, expectedVersion) =>
  request(`/content/${section}`, {
    method: 'PUT',
    cache: 'no-store',
    body: JSON.stringify(expectedVersion === undefined ? { data } : { data, expectedVersion }),
  });
