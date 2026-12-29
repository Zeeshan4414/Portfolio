import { env } from '../config/env.js';
import { Admin } from '../models/Admin.js';
import { Content } from '../models/Content.js';
import { defaultContent } from '../data/defaultContent.js';

// Idempotent auto-seed for serverless cold starts, so first deploy needs
// no local seed scripts and no seed endpoint:
// - Admin: created insert-only from ADMIN_EMAIL + ADMIN_PASSWORD_HASH
//   (bcrypt hash only, never a plaintext password) when no admin exists.
//   An existing admin is never modified, so changing the env hash later
//   does NOT rotate the password (use seed:admin locally for that).
// - Content: default sections inserted only when missing ($setOnInsert),
//   so dashboard edits are never overwritten on later cold starts.
// Both writes are upserts against unique indexes (Admin.email,
// Content.section), so concurrent cold-start containers cannot create
// duplicates; a losing racer sees a duplicate-key error, treated as
// "already exists". Logs carry counts only, never emails or hashes.

const BCRYPT_HASH = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/;

function isDuplicateKey(error) {
  return error?.code === 11000;
}

async function ensureAdmin() {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  const passwordHash = env.ADMIN_PASSWORD_HASH?.trim();
  if (!email || !passwordHash) return 'skipped';
  if (!BCRYPT_HASH.test(passwordHash)) return 'skipped-invalid-hash';
  if (await Admin.exists({})) return 'exists';
  try {
    const result = await Admin.updateOne(
      { email },
      { $setOnInsert: { email, passwordHash, role: 'admin', tokenVersion: 0 } },
      { upsert: true },
    );
    return result.upsertedCount ? 'created' : 'exists';
  } catch (error) {
    if (isDuplicateKey(error)) return 'exists';
    throw error;
  }
}

async function ensureContent() {
  const sections = Object.entries(defaultContent);
  const existing = await Content.countDocuments({
    section: { $in: sections.map(([section]) => section) },
  });
  if (existing >= sections.length) return 0;
  let seeded = 0;
  for (const [section, data] of sections) {
    try {
      const result = await Content.updateOne(
        { section },
        { $setOnInsert: { section, data, version: 1 } },
        { upsert: true },
      );
      seeded += result.upsertedCount;
    } catch (error) {
      if (!isDuplicateKey(error)) throw error;
    }
  }
  return seeded;
}

// One-time, idempotent migration: production was seeded with
// skills: [] before the Skills editor existed, and insert-only
// bootstrap would never fill it. Fill only when still empty, so
// owner edits are never overwritten. Safe to run on every cold start.
//
// The empty check MUST use $size: Mongoose casts a plain
// { data: [] } filter on a Mixed path to { data: { $in: [] } },
// which matches nothing, so the original migration silently never
// ran in production (verified 2026-12-30). $size: 0 only matches a
// stored empty array; null/missing cover legacy shapes. A non-empty
// owner-edited array can never match any branch.
export function skillsFillFilter() {
  return {
    section: 'skills',
    $or: [{ data: { $size: 0 } }, { data: null }, { data: { $exists: false } }],
  };
}

export function isEmptySkillsData(data) {
  return data == null || (Array.isArray(data) && data.length === 0);
}

async function ensureSkills() {
  const result = await Content.updateOne(
    skillsFillFilter(),
    { $set: { data: defaultContent.skills }, $inc: { version: 1 } },
  );
  return result.modifiedCount;
}

async function bootstrap() {
  // Each step is isolated: a failure in one (e.g. admin env) must
  // not block the others (content seed, skills fill) on cold start.
  let admin = 'error';
  let seeded = 0;
  let skillsFilled = 0;
  try { admin = await ensureAdmin(); } catch (error) { console.error('bootstrap admin failed:', error.message); }
  try { seeded = await ensureContent(); } catch (error) { console.error('bootstrap content failed:', error.message); }
  try { skillsFilled = await ensureSkills(); } catch (error) { console.error('bootstrap skills failed:', error.message); }
  if (skillsFilled) console.log('bootstrap: skills section filled from defaults (was empty)');
  console.log(`bootstrap: admin ${admin}, content seeded ${seeded} section(s)`);
}

// Memoized per warm container: the first invocation pays the checks,
// later invocations await an already-resolved promise. A failure clears
// the memo so the next invocation retries, and never fails the request
// itself (public content keeps serving; login works once bootstrap does).
const state = globalThis.__portfolioBootstrap ?? { promise: null };
globalThis.__portfolioBootstrap = state;

export function ensureBootstrap() {
  if (!state.promise) {
    state.promise = bootstrap().catch((error) => {
      state.promise = null;
      console.error('bootstrap failed, will retry on next invocation:', error.message);
    });
  }
  return state.promise;
}
