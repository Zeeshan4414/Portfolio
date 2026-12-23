import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDb } from '../config/db.js';
import { Admin } from '../models/Admin.js';

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
let passwordHash = process.env.ADMIN_PASSWORD_HASH?.trim();
if (!email) throw new Error('ADMIN_EMAIL is required');
if (!passwordHash) {
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 12) throw new Error('Set ADMIN_PASSWORD_HASH, or ADMIN_PASSWORD (min 12 chars) only for seeding');
  passwordHash = await bcrypt.hash(password, 12);
}
if (!/^\$2[aby]\$\d{2}\$/.test(passwordHash)) throw new Error('ADMIN_PASSWORD_HASH is not a bcrypt hash');

await connectDb();
await Admin.findOneAndUpdate(
  { email },
  { $set: { passwordHash, role: 'admin' }, $inc: { tokenVersion: 1 } },
  { upsert: true, new: true, setDefaultsOnInsert: true },
);
console.log(`Admin seeded for ${email}; existing sessions revoked. Remove ADMIN_PASSWORD from env now.`);
await mongoose.disconnect();
