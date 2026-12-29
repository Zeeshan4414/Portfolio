import { Content, CONTENT_SECTIONS } from '../models/Content.js';
import { notFound, conflict } from '../utils/ApiError.js';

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

// Optimistic concurrency: when the dashboard sends expectedVersion
// (the version it loaded), the update is an atomic compare-and-set in
// MongoDB, so a stale tab can never silently overwrite a newer save.
// Absent expectedVersion keeps the old behaviour (backward compatible
// for clients that do not send it).
export async function putSection(section, data, adminId, expectedVersion) {
  if (expectedVersion === undefined || expectedVersion === null) {
    return Content.findOneAndUpdate(
      { section },
      { $set: { data, updatedBy: adminId }, $inc: { version: 1 } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
    ).lean();
  }
  const updated = await Content.findOneAndUpdate(
    { section, version: expectedVersion },
    { $set: { data, updatedBy: adminId }, $inc: { version: 1 } },
    { new: true, runValidators: true },
  ).lean();
  if (updated) return updated;
  const existing = await Content.findOne({ section }).lean();
  if (!existing) {
    if (expectedVersion === 0) {
      return Content.findOneAndUpdate(
        { section },
        { $setOnInsert: { section, data, version: 1, updatedBy: adminId } },
        { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
      ).lean();
    }
    throw notFound(`Content section '${section}' not seeded yet`);
  }
  const err = conflict(
    'This section was changed in another tab. Reload to see the latest version before saving — your edits on this screen are kept.',
    [{ path: 'version', message: `Current version is ${existing.version}; you loaded version ${expectedVersion}.` }],
  );
  err.currentVersion = existing.version;
  throw err;
}
