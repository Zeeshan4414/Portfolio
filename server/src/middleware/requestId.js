import crypto from 'node:crypto';
// Correlates logs with the requestId returned in error envelopes.
export function requestId(req, res, next) {
  req.id = req.get('x-request-id')?.slice(0, 64) || crypto.randomUUID();
  res.set('X-Request-Id', req.id);
  next();
}
