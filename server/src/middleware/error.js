import { ApiError, defaultCode } from '../utils/ApiError.js';

// One error envelope everywhere (RFC 9457-aligned discipline):
// { success:false, error:{ code, message, details?, requestId } }
export function errorBody(err, req) {
  return {
    success: false,
    error: {
      code: err.code || defaultCode(err.status || 500),
      message: err.message,
      ...(err.details ? { details: err.details } : {}),
      ...(err.currentVersion !== undefined ? { currentVersion: err.currentVersion } : {}),
      ...(req?.id ? { requestId: req.id } : {}),
    },
  };
}

// Normalize known library errors into operational ApiErrors.
export function normalizeError(err) {
  if (err instanceof ApiError) return err;
  if (err?.type === 'entity.too.large' || err?.status === 413) {
    return new ApiError(413, 'The content you sent is too large to save. Reduce image sizes and try again.', undefined, 'PAYLOAD_TOO_LARGE');
  }
  if (err?.type === 'entity.parse.failed' || (err instanceof SyntaxError && err?.status === 400)) {
    return new ApiError(400, 'Request body is not valid JSON.', undefined, 'BAD_REQUEST');
  }
  if (err?.message === 'Origin not allowed by CORS') {
    return new ApiError(403, 'This origin is not allowed to call the API.', undefined, 'FORBIDDEN');
  }
  if (err?.name === 'ValidationError') {
    const details = Object.values(err.errors || {}).map((e) => ({ path: e.path, message: e.message }));
    return new ApiError(422, 'Some fields need attention. Please fix the highlighted fields and save again.', details, 'VALIDATION_FAILED');
  }
  if (err?.name === 'MongooseError' || err?.name === 'MongoServerSelectionError' || err?.name === 'MongoNetworkError') {
    return new ApiError(503, 'Database unavailable, please try again shortly.', undefined, 'DATABASE_UNAVAILABLE');
  }
  if (err?.status && err.status < 500 && err.expose) {
    return new ApiError(err.status, err.message);
  }
  return null; // unknown -> generic 500, no internals leaked
}

export function notFoundHandler(req, res) {
  const err = new ApiError(404, `Route not found: ${req.method} ${req.originalUrl}`);
  res.status(404).json(errorBody(err, req));
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  if (res.headersSent) return next(err);
  const normalized = normalizeError(err);
  if (!normalized) {
    console.error(`[${req.id || '-'}]`, err);
    const generic = new ApiError(500, process.env.NODE_ENV === 'production' ? 'Something went wrong on our side. Please try again.' : err.message, undefined, 'INTERNAL');
    return res.status(500).json(errorBody(generic, req));
  }
  if (normalized.status >= 500) console.error(`[${req.id || '-'}]`, err);
  return res.status(normalized.status).json(errorBody(normalized, req));
}
