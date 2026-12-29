import { verifyAccessToken } from '../services/tokenService.js';
import { Admin } from '../models/Admin.js';
import { unauthorized, sessionExpired } from '../utils/ApiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const requireAuth = asyncHandler(async (req, res, next) => {
  const header = req.get('authorization') || '';
  const [scheme, token] = header.split(' ');
  if (scheme !== 'Bearer' || !token) throw unauthorized('Access token missing');
  let payload;
  try { payload = verifyAccessToken(token); } catch { throw sessionExpired(); }
  const admin = await Admin.findById(payload.sub);
  if (!admin || payload.tokenVersion !== admin.tokenVersion) throw sessionExpired('Your session was revoked. Please sign in again.');
  req.admin = admin;
  next();
});
