import rateLimit from 'express-rate-limit';
const handler = (req, res) => res.status(429).json({ success: false, error: { message: 'Too many requests, try again later' } });
export const apiLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 300, standardHeaders: 'draft-7', legacyHeaders: false, handler });
export const loginLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 5, standardHeaders: 'draft-7', legacyHeaders: false, handler, skipSuccessfulRequests: true });
export const refreshLimiter = rateLimit({ windowMs: 15 * 60 * 1000, limit: 30, standardHeaders: 'draft-7', legacyHeaders: false, handler });
