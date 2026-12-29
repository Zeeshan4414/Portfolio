import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ApiError } from '../src/utils/ApiError.js';
import { normalizeError, errorBody } from '../src/middleware/error.js';

test('envelope carries code, message, details, requestId', () => {
  const err = new ApiError(422, 'Some fields need attention.', [{ path: 'data[0].title', message: 'Project 1: title is required' }], 'VALIDATION_FAILED');
  const body = errorBody(err, { id: 'req-1' });
  assert.equal(body.success, false);
  assert.equal(body.error.code, 'VALIDATION_FAILED');
  assert.equal(body.error.details[0].path, 'data[0].title');
  assert.equal(body.error.requestId, 'req-1');
});

test('body-parser errors normalize to friendly 400/413', () => {
  assert.equal(normalizeError({ type: 'entity.parse.failed', status: 400 }).status, 400);
  const large = normalizeError({ type: 'entity.too.large', status: 413 });
  assert.equal(large.status, 413);
  assert.equal(large.code, 'PAYLOAD_TOO_LARGE');
});

test('CORS rejection normalizes to 403, mongoose to 503', () => {
  assert.equal(normalizeError(new Error('Origin not allowed by CORS')).status, 403);
  const db = normalizeError(Object.assign(new Error('no server'), { name: 'MongoServerSelectionError' }));
  assert.equal(db.status, 503);
  assert.equal(db.code, 'DATABASE_UNAVAILABLE');
});

test('unknown errors are not exposed (null -> generic 500)', () => {
  assert.equal(normalizeError(new Error('secret internal detail')), null);
});

test('ApiError passes through unchanged with default code by status', () => {
  const err = new ApiError(404, 'Nope');
  assert.equal(normalizeError(err), err);
  assert.equal(err.code, 'NOT_FOUND');
});
