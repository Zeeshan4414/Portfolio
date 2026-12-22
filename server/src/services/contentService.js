import { Content, CONTENT_SECTIONS } from '../models/Content.js';
import { notFound } from '../utils/ApiError.js';

export async function getAllContent() {
  const docs = await Content.find({}).lean();
  const content = Object.fromEntries(CONTENT_SECTIONS.map((s) => [s, null]));
  for (const doc of docs) content[doc.section] = doc.data;
  const updatedAt = docs.reduce((max, d) => Math.max(max, new Date(d.updatedAt).getTime()), 0);
  return { content, updatedAt: updatedAt ? new Date(updatedAt).toISOString() : null };
}
export async function getSection(section) {
  const doc = await Content.findOne({ section }).lean();
  if (!doc) throw notFound(`Content section '${section}' not seeded yet`);
  return doc;
}
export async function putSection(section, data, adminId) {
  return Content.findOneAndUpdate(
    { section },
    { $set: { data, updatedBy: adminId }, $inc: { version: 1 } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
  ).lean();
}
