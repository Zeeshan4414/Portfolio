// Phase 6: same-origin API client. Access token lives in memory only
// (never localStorage); refresh token is the httpOnly cookie set by
// /api/auth. Relative /api works on Vercel (function) and via the
// Vite dev proxy if configured.
let accessToken = null;
let refreshPromise = null;

export class ApiError extends Error {
  constructor(message, status) { super(message); this.status = status; }
}
export const setAccessToken = (t) => { accessToken = t; };
export const clearAccessToken = () => { accessToken = null; };

async function raw(path, options = {}) {
  const { timeoutMs, ...init } = options;
  const controller = timeoutMs ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const res = await fetch(`/api${path}`, {
      credentials: 'include',
      ...init,
      signal: controller ? controller.signal : init.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...(init.headers || {}),
      },
    });
    const body = await res.json().catch(() => null);
    if (!res.ok || !body?.success) {
      throw new ApiError(body?.error?.message || `Request failed (${res.status})`, res.status);
    }
    return body.data;
  } finally { if (timer) clearTimeout(timer); }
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
      await refreshSession();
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
export const getSection = (section) => request(`/content/${section}`);
export const putSection = (section, data) =>
  request(`/content/${section}`, { method: 'PUT', body: JSON.stringify({ data }) });
