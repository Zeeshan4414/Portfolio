import bcrypt from 'bcryptjs';
import { Admin } from '../models/Admin.js';
import { unauthorized } from '../utils/ApiError.js';
import { createSession, rotateRefreshToken, revokeRefreshToken } from './tokenService.js';

// Dummy hash keeps timing similar when email does not exist.
const DUMMY_HASH = '$2a$12$abcdefghijklmnopqrstuuABCDEFGHIJKLMNOPQRSTUVWXYZ01234';
export async function login(email, password, req) {
  const admin = await Admin.findOne({ email: email.toLowerCase() }).select('+passwordHash');
  const ok = await bcrypt.compare(password, admin?.passwordHash || DUMMY_HASH);
  if (!admin || !ok) throw unauthorized('Invalid email or password');
  const session = await createSession(admin, req);
  return { admin, ...session };
}
export const refresh = (token, req) => rotateRefreshToken(token, req);
export const logout = (token) => revokeRefreshToken(token);
export function publicAdmin(admin) {
  return { id: String(admin._id), email: admin.email, role: admin.role };
}
