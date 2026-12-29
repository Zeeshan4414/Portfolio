import { z } from 'zod';
import { CONTENT_SECTIONS } from '../models/Content.js';

export const MEDIA_LIMITS = {
  profileImage: 200 * 1024,
  aboutImage: 350 * 1024,
  resume: 200 * 1024,
};
const MAX_CONTENT_PAYLOAD_BYTES = 800 * 1024;
const jsonValue = z.lazy(() =>
  z.union([
    z.string().max(20000),
    z.number().finite(),
    z.boolean(),
    z.null(),
    z.array(jsonValue).max(200),
    z.record(z.string().max(100), jsonValue),
  ]),
);
const decodeDataUrl = (value, mime) => {
  if (typeof value !== 'string') return null;
  const prefix = `data:${mime};base64,`;
  if (!value.startsWith(prefix)) return null;
  const base64 = value.slice(prefix.length);
  if (!base64 || base64.length % 4 !== 0 || !/^[A-Za-z0-9+/]+={0,2}$/.test(base64)) return null;
  const buffer = Buffer.from(base64, 'base64');
  // Reject non-canonical base64 that Buffer would otherwise tolerate.
  if (buffer.toString('base64') !== base64) return null;
  return buffer;
};
const isWebP = (b) => b.length >= 12 && b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP';
const isPdf = (b) => b.length >= 5 && b.toString('ascii', 0, 5) === '%PDF-';
const addIssue = (ctx, path, message) => ctx.addIssue({ code: z.ZodIssueCode.custom, path, message });
const validateImage = (ctx, data, field) => {
  if (!(field in data) || data[field] === null || data[field] === '') return;
  const buffer = decodeDataUrl(data[field], 'image/webp');
  if (!buffer || !isWebP(buffer)) addIssue(ctx, ['data', field], `${field} must be a WebP data URL`);
  else if (buffer.length > MEDIA_LIMITS[field]) addIssue(ctx, ['data', field], `${field} exceeds ${MEDIA_LIMITS[field] / 1024}KB`);
};
const validateResume = (ctx, data) => {
  if (!('resume' in data) || data.resume === null) return;
  const resume = data.resume;
  if (!resume || typeof resume !== 'object' || Array.isArray(resume)) {
    addIssue(ctx, ['data', 'resume'], 'resume must be an object or null');
    return;
  }
  const allowed = new Set(['dataUrl', 'fileName', 'size', 'uploadedAt']);
  Object.keys(resume).forEach((key) => { if (!allowed.has(key)) addIssue(ctx, ['data', 'resume', key], 'Unknown resume field'); });
  const buffer = decodeDataUrl(resume.dataUrl, 'application/pdf');
  if (!buffer || !isPdf(buffer)) addIssue(ctx, ['data', 'resume', 'dataUrl'], 'resume must be a PDF data URL');
  else if (buffer.length > MEDIA_LIMITS.resume) addIssue(ctx, ['data', 'resume', 'dataUrl'], 'resume exceeds 200KB');
  if (typeof resume.fileName !== 'string' || !/^[^\\/:*?"<>|]+\.pdf$/i.test(resume.fileName) || resume.fileName.length > 180) addIssue(ctx, ['data', 'resume', 'fileName'], 'resume fileName must be a PDF filename');
  if (!Number.isInteger(resume.size) || resume.size <= 0 || (buffer && resume.size !== buffer.length)) addIssue(ctx, ['data', 'resume', 'size'], 'resume size must match the PDF byte length');
  if (typeof resume.uploadedAt !== 'string' || Number.isNaN(Date.parse(resume.uploadedAt))) addIssue(ctx, ['data', 'resume', 'uploadedAt'], 'resume uploadedAt must be an ISO date');
};
export const sectionParamSchema = z.object({ section: z.enum(CONTENT_SECTIONS) });

// --- Per-section schemas -------------------------------------------------
// The URL :section param is the discriminator, so validation uses a
// registry keyed by section instead of a union: object sections (hero,
// personal) and array sections (projects, services, experience, skills)
// each get their own schema with owner-friendly messages. Array items
// are loose (.passthrough) because the dashboard resubmits seeded items
// whole, including fields it does not edit (tags, imageAlt, outcome);
// known fields are still type/length checked. Only the authenticated
// owner can write, so preserving unknown keys is safe here.
const reqString = (label, max) =>
  z.string({ required_error: `${label} is required`, invalid_type_error: `${label} must be text` })
    .trim().min(1, `${label} is required`).max(max, `${label} must be ${max} characters or fewer`);
const optString = (label, max) =>
  z.string({ invalid_type_error: `${label} must be text` }).max(max, `${label} must be ${max} characters or fewer`).optional();
// Link fields accept any string (including '#' placeholders and
// relative paths) up to a length cap; no URL-format rejection.
const optLink = (label) => optString(label, 2000).nullable().optional();
const stringList = (label, maxItems, maxLen) =>
  z.array(z.string().trim().min(1, `${label} entries cannot be empty`).max(maxLen, `${label} entries must be ${maxLen} characters or fewer`),
    { invalid_type_error: `${label} must be a list` }).max(maxItems, `${label} can have at most ${maxItems} entries`);
const statField = (label) =>
  z.union([
    z.number({ invalid_type_error: `${label} must be a number` }).int(`${label} must be a whole number`).min(0, `${label} cannot be negative`).max(100000, `${label} is too large`),
    z.string().trim().regex(/^\d+$/, `${label} must be a whole number`).transform(Number),
  ], { invalid_type_error: `${label} must be a number` }).optional();

const heroSchema = z.object({
  name: optString('Name', 120),
  work: optString('Professional role', 160),
  country: optString('Location', 120),
  description: optString('Profile summary', 5000),
  profileImage: z.unknown().optional(),
  resume: z.unknown().optional(),
}).passthrough();

const personalSchema = z.object({
  introduction: optString('Introduction', 10000),
  skills: stringList('Skills', 100, 80).optional(),
  projects: statField('Projects count'),
  services: statField('Services count'),
  clients: statField('Happy clients'),
  aboutImage: z.unknown().optional(),
}).passthrough();

const projectItem = z.object({
  id: z.union([z.number(), z.string().max(100)]).optional(),
  title: reqString('Project title', 200),
  type: optString('Project type', 120),
  link: optLink('Project link'),
  description: optString('Project description', 5000),
  demoUrl: optLink('Demo link'),
  repoUrl: optLink('Repository link'),
  image: optString('Project image', 500).nullable().optional(),
  imageAlt: optString('Project image alt text', 500),
  outcome: optString('Project outcome', 2000),
  tags: stringList('Project tags', 30, 60).optional(),
}).passthrough();

const serviceItem = z.object({
  id: z.union([z.number(), z.string().max(100)]).optional(),
  number: optString('Service number', 10),
  title: reqString('Service title', 200),
  description: reqString('Service description', 5000),
  link: optLink('Service link'),
}).passthrough();

const experienceItem = z.object({
  company: reqString('Company name', 200),
  role: reqString('Job role', 200),
  duration: reqString('Duration', 120),
  description: z.array(
    z.string().trim().min(1, 'Experience description lines cannot be empty').max(2000, 'Experience description lines must be 2000 characters or fewer'),
    { required_error: 'Experience description is required', invalid_type_error: 'Experience description must be a list of lines' },
  ).min(1, 'Add at least one description line').max(50, 'Experience description can have at most 50 lines'),
}).passthrough();

const skillCategory = z.object({
  category: reqString('Skill category', 120),
  items: stringList('Skill items', 100, 80).min(1, 'Add at least one skill in this category'),
}).passthrough();

const arraySection = (item, label) =>
  z.array(item, { required_error: `${label} must be a list`, invalid_type_error: `${label} must be a list` })
    .min(1, `Add at least one ${label.toLowerCase().replace(/s$/, '')}`)
    .max(100, `${label} can have at most 100 entries`);

export const sectionDataSchemas = {
  hero: heroSchema,
  personal: personalSchema,
  projects: arraySection(projectItem, 'Projects'),
  services: arraySection(serviceItem, 'Services'),
  experience: arraySection(experienceItem, 'Experience'),
  skills: arraySection(skillCategory, 'Skills'),
};

const MEDIA_KEYS = ['profileImage', 'aboutImage', 'resume'];
function makePutContentSchema(section) {
  return z.object({
    data: sectionDataSchemas[section],
    expectedVersion: z.number({ invalid_type_error: 'expectedVersion must be a number' })
      .int('expectedVersion must be a whole number')
      .nonnegative('expectedVersion cannot be negative')
      .optional(),
  }).superRefine((value, ctx) => {
    if (Buffer.byteLength(JSON.stringify(value), 'utf8') > MAX_CONTENT_PAYLOAD_BYTES) {
      addIssue(ctx, ['data'], 'Content is too large to save (800KB limit). Reduce image sizes and try again.');
    }
    const data = value.data;
    if (data && typeof data === 'object' && !Array.isArray(data)) {
      validateImage(ctx, data, 'profileImage');
      validateImage(ctx, data, 'aboutImage');
      validateResume(ctx, data);
      // Unknown extra keys on object sections must still be plain JSON
      // within caps (known fields were already schema-checked).
      Object.entries(data).forEach(([key, entry]) => {
        if (MEDIA_KEYS.includes(key)) return;
        if (!jsonValue.safeParse(entry).success) addIssue(ctx, ['data', key], 'This value is not valid content');
      });
    }
  });
}

export const putContentSchemas = Object.fromEntries(
  CONTENT_SECTIONS.map((section) => [section, makePutContentSchema(section)]),
);
// Backwards-compatible alias (hero object schema); routes use the registry.
export const putContentSchema = putContentSchemas.hero;
