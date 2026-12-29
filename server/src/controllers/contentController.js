import crypto from 'node:crypto';
import { asyncHandler } from '../utils/asyncHandler.js';
import { getAllContent, getSection, putSection } from '../services/contentService.js';

function cacheHeaders(res, payload) {
  const etag = `"${crypto.createHash('sha256').update(JSON.stringify(payload)).digest('hex')}"`;
  res.set('ETag', etag);
  // Owner edits must appear on the very next load: store but always
  // revalidate. Unchanged content costs a cheap 304 via ETag.
  res.set('Cache-Control', 'public, max-age=0, must-revalidate');
  return etag;
}
export const getAllController = asyncHandler(async (req, res) => {
  const data = await getAllContent();
  const etag = cacheHeaders(res, data);
  if (req.get('if-none-match') === etag) return res.status(304).end();
  res.json({ success: true, data });
});
export const getSectionController = asyncHandler(async (req, res) => {
  const doc = await getSection(req.params.section);
  const data = { section: doc.section, data: doc.data, version: doc.version, updatedAt: doc.updatedAt };
  const etag = cacheHeaders(res, data);
  if (req.get('if-none-match') === etag) return res.status(304).end();
  res.json({ success: true, data });
});
export const putSectionController = asyncHandler(async (req, res) => {
  const doc = await putSection(req.params.section, req.body.data, req.admin._id, req.body.expectedVersion);
  res.set('Cache-Control', 'no-store');
  res.json({ success: true, data: { section: doc.section, data: doc.data, version: doc.version, updatedAt: doc.updatedAt } });
});
