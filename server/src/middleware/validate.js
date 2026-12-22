import { ApiError } from '../utils/ApiError.js';
export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return next(new ApiError(422, 'Validation failed', result.error.flatten().fieldErrors));
  }
  req.body = result.data;
  next();
};
export const validateParams = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.params);
  if (!result.success) return next(new ApiError(422, 'Validation failed', result.error.flatten().fieldErrors));
  req.params = result.data;
  next();
};
