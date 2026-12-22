import mongoose from 'mongoose';
import { connectDb } from '../config/db.js';
import { Content } from '../models/Content.js';
import { defaultContent } from '../data/defaultContent.js';

await connectDb();
for (const [section, data] of Object.entries(defaultContent)) {
  // Insert only when missing; never overwrite dashboard edits on re-seed.
  const result = await Content.updateOne(
    { section },
    { $setOnInsert: { section, data, version: 1 } },
    { upsert: true },
  );
  console.log(section, result.upsertedCount ? 'seeded' : 'already exists, kept');
}
await mongoose.disconnect();
