import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { RefreshToken } from '../models/RefreshToken.js';
import { sha256, randomId } from '../utils/hash.js';
import { unauthorized } from '../utils/ApiError.js';

export const ACCESS_TTL = '15m';
export const REFRESH_TTL_MS = 7 * 24 * 60 * 60 * 1000;
export const REFRESH_COOKIE = 'refreshToken';

export function signAccessToken(admin) {
  return jwt.sign(
    { email: admin.email, role: admin.role, tokenVersion: admin.tokenVersion },
    env.JWT_ACCESS_SECRET,
    { subject: String(admin._id), expiresIn: ACCESS_TTL, issuer: env.JWT_ISSUER, audience: env.JWT_AUDIENCE },
  );
}
export function verifyAccessToken(token) {
  return jwt.verify(token, env.JWT_ACCESS_SECRET, { issuer: env.JWT_ISSUER, audience: env.JWT_AUDIENCE });
}

async function issueRefresh(admin, familyId, req) {
  const jti = randomId();
  const token = jwt.sign({ familyId, tokenVersion: admin.tokenVersion }, env.JWT_REFRESH_SECRET, {
    subject: String(admin._id), jwtid: jti, expiresIn: '7d', issuer: env.JWT_ISSUER, audience: env.JWT_AUDIENCE,
  });
  await RefreshToken.create({
    admin: admin._id, familyId, tokenHash: sha256(token),
    expiresAt: new Date(Date.now() + REFRESH_TTL_MS),
    userAgent: req?.get?.('user-agent')?.slice(0, 300), ip: req?.ip,
  });
  return token;
}

export async function createSession(admin, req) {
  const familyId = randomId();
  return { accessToken: signAccessToken(admin), refreshToken: await issueRefresh(admin, familyId, req) };
}

export async function rotateRefreshToken(token, req) {
  if (!token) throw unauthorized('Refresh token missing');
  let payload;
  try {
    payload = jwt.verify(token, env.JWT_REFRESH_SECRET, { issuer: env.JWT_ISSUER, audience: env.JWT_AUDIENCE });
  } catch { throw unauthorized('Refresh token invalid or expired'); }

  const hash = sha256(token);
  const record = await RefreshToken.findOne({ tokenHash: hash }).populate('admin');
  if (!record || !record.admin) throw unauthorized('Refresh token not recognized');

  // Reuse detection: a rotated/revoked token presented again revokes the family.
  if (record.usedAt || record.revokedAt) {
    await RefreshToken.updateMany(
      { familyId: record.familyId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
    throw unauthorized('Refresh token reuse detected; session revoked');
  }
  if (record.expiresAt <= new Date()) throw unauthorized('Refresh token expired');
  if (payload.tokenVersion !== record.admin.tokenVersion) throw unauthorized('Session revoked');

  const nextToken = await issueRefresh(record.admin, record.familyId, req);
  record.usedAt = new Date();
  record.replacedByHash = sha256(nextToken);
  await record.save();
  return { admin: record.admin, accessToken: signAccessToken(record.admin), refreshToken: nextToken };
}

export async function revokeRefreshToken(token) {
  if (!token) return;
  const record = await RefreshToken.findOne({ tokenHash: sha256(token) });
  if (record) {
    await RefreshToken.updateMany(
      { familyId: record.familyId, revokedAt: null },
      { $set: { revokedAt: new Date() } },
    );
  }
}

export function refreshCookieOptions() {
  return {
    httpOnly: true,
    secure: env.isProduction || env.COOKIE_SAMESITE === 'none',
    sameSite: env.COOKIE_SAMESITE,
    path: '/api/auth',
    maxAge: REFRESH_TTL_MS,
  };
}
export function clearCookieOptions() {
  const options = { ...refreshCookieOptions() };
  delete options.maxAge;
  return options;
}
