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
export const putContentSchema = z.object({
  data: z.record(z.string().max(100), z.unknown()),
  expectedVersion: z.number().int().nonnegative().optional(),
}).superRefine((value, ctx) => {
  if (Buffer.byteLength(JSON.stringify(value), 'utf8') > MAX_CONTENT_PAYLOAD_BYTES) addIssue(ctx, ['data'], 'Content payload exceeds 800KB');
  validateImage(ctx, value.data, 'profileImage');
  validateImage(ctx, value.data, 'aboutImage');
  validateResume(ctx, value.data);
  Object.entries(value.data).forEach(([key, entry]) => {
    if (['profileImage', 'aboutImage', 'resume'].includes(key)) return;
    const result = jsonValue.safeParse(entry);
    if (!result.success) addIssue(ctx, ['data', key], 'Invalid content value');
  });
});
