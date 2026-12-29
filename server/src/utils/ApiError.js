// Operational API error: safe to show its message to the client.
// Unknown/programmer errors never become ApiErrors; the central error
// handler turns them into a generic 500 without leaking internals.
export class ApiError extends Error {
  constructor(status, message, details, code) {
    super(message);
    this.status = status;
    this.details = details;
    this.code = code || defaultCode(status);
    this.expose = true;
  }
}
export function defaultCode(status) {
  return {
    400: 'BAD_REQUEST', 401: 'UNAUTHORIZED', 403: 'FORBIDDEN',
    404: 'NOT_FOUND', 409: 'CONFLICT', 413: 'PAYLOAD_TOO_LARGE',
    422: 'VALIDATION_FAILED', 429: 'RATE_LIMITED',
    503: 'DATABASE_UNAVAILABLE',
  }[status] || 'INTERNAL';
}
export const unauthorized = (message = 'Unauthorized', code) => new ApiError(401, message, undefined, code);
export const sessionExpired = (message = 'Your session expired. Please sign in again.') =>
  new ApiError(401, message, undefined, 'SESSION_EXPIRED');
export const notFound = (message = 'Not found') => new ApiError(404, message);
export const conflict = (message, details) => new ApiError(409, message, details, 'CONFLICT');
