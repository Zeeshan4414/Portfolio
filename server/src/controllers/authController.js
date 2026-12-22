import { asyncHandler } from '../utils/asyncHandler.js';
import { login, refresh, logout, publicAdmin } from '../services/authService.js';
import { REFRESH_COOKIE, refreshCookieOptions, clearCookieOptions } from '../services/tokenService.js';

function sendSession(res, admin, accessToken, refreshToken) {
  res.cookie(REFRESH_COOKIE, refreshToken, refreshCookieOptions());
  res.json({ success: true, data: { admin: publicAdmin(admin), accessToken, accessTokenExpiresIn: 900 } });
}
export const loginController = asyncHandler(async (req, res) => {
  const { admin, accessToken, refreshToken } = await login(req.body.email, req.body.password, req);
  sendSession(res, admin, accessToken, refreshToken);
});
export const refreshController = asyncHandler(async (req, res) => {
  const { admin, accessToken, refreshToken } = await refresh(req.cookies?.[REFRESH_COOKIE], req);
  sendSession(res, admin, accessToken, refreshToken);
});
export const logoutController = asyncHandler(async (req, res) => {
  await logout(req.cookies?.[REFRESH_COOKIE]);
  res.clearCookie(REFRESH_COOKIE, clearCookieOptions());
  res.json({ success: true, data: { loggedOut: true } });
});
export const meController = asyncHandler(async (req, res) => {
  res.json({ success: true, data: { admin: publicAdmin(req.admin) } });
});
