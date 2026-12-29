import { ApiError } from '../utils/ApiError.js';
import { putContentSchemas } from '../validation/contentSchemas.js';

// Map Zod issues to a flat, owner-friendly details list with full
// paths, e.g. { path: 'projects[1].title', message: 'Project 2: ...' }.
// flatten() is deliberately not used: it drops nested paths.
const SECTION_LABELS = {
  projects: 'Project', services: 'Service', experience: 'Experience', skills: 'Skill category',
};
export function mapZodIssues(error, section) {
  return error.issues.map((issue) => {
    const path = issue.path.reduce((acc, part) => {
      if (typeof part === 'number') return `${acc}[${part}]`;
      return acc ? `${acc}.${part}` : String(part);
    }, '');
    let message = issue.message;
    // Array items are zero-based in paths; people count from one.
    const index = issue.path.find((part) => typeof part === 'number');
    if (section && SECTION_LABELS[section] && index !== undefined && !message.startsWith(`${SECTION_LABELS[section]} ${index + 1}:`)) {
      message = `${SECTION_LABELS[section]} ${index + 1}: ${message.charAt(0).toLowerCase()}${message.slice(1)}`;
    }
    return { path: path || 'data', message };
  });
}

function validationError(error, section) {
  return new ApiError(422, 'Some fields need attention. Please fix the highlighted fields and save again.', mapZodIssues(error, section), 'VALIDATION_FAILED');
}

export const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) return next(validationError(result.error));
  req.body = result.data;
  next();
};

// Section-aware content validation: the :section route param selects
// the schema from the registry (object vs array sections).
export const validateContent = (req, res, next) => {
  const schema = putContentSchemas[req.params.section];
  if (!schema) return next(new ApiError(404, `Content section '${req.params.section}' does not exist.`, undefined, 'NOT_FOUND'));
  const result = schema.safeParse(req.body);
  if (!result.success) return next(validationError(result.error, req.params.section));
  req.body = result.data;
  next();
};

export const validateParams = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.params);
  if (!result.success) {
    // Unknown section names are a missing resource, not bad body data.
    const section = req.params?.section;
    if (section) return next(new ApiError(404, `Content section '${section}' does not exist.`, undefined, 'NOT_FOUND'));
    return next(validationError(result.error));
  }
  req.params = result.data;
  next();
};
