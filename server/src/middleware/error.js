import { env } from '../config/env.js';
export function notFoundHandler(req, res) {
  res.status(404).json({ success: false, error: { message: `Route not found: ${req.method} ${req.originalUrl}` } });
}
// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const status = err.status || (err.name === 'ValidationError' ? 422 : 500);
  if (status >= 500) console.error(err);
  res.status(status).json({
    success: false,
    error: {
      message: status >= 500 && env.isProduction ? 'Internal server error' : err.message,
      ...(err.details ? { details: err.details } : {}),
    },
  });
}
