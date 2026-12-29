# Zeeshan Portfolio API

Node.js + Express + MongoDB Atlas backend for JWT admin auth and dashboard CMS content. Stage 1 backend only; frontend integration is Stage 2.

## Local setup
1. Create a free MongoDB Atlas M0 cluster, database user, and network access entry. For Vercel serverless (dynamic egress IPs) Atlas network access generally must allow `0.0.0.0/0`; use a strong unique DB password and least-privilege user.
2. Copy `.env.example` to `.env`, fill values. Generate two different 32+ char JWT secrets.
3. `npm install`
4. `npm run seed:admin` with `ADMIN_EMAIL` plus `ADMIN_PASSWORD_HASH` (preferred) or temporary `ADMIN_PASSWORD`.
5. `npm run seed:content`
6. `npm run dev`

## Vercel serverless setup (production)
- Frontend and API deploy together from the repo root: Vite build for the
  site, `api/index.js` as a Node serverless function for every `/api/*`
  route (`vercel.json` rewrites `/api/(.*)` to the function BEFORE the SPA
  fallback; immutable `/assets/*` cache headers preserved).
- Server dependencies live in the ROOT `package.json` so Vercel installs
  them for the function. `server/package.json` remains for local runs/seeds.
- Set in Vercel Project Settings -> Environment Variables (Production +
  Preview): `MONGODB_URI`, `JWT_ACCESS_SECRET`, `JWT_REFRESH_SECRET`
  (two different 32+ char secrets), `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`,
  `COOKIE_SAMESITE=lax`, `CORS_ORIGINS=https://zeeshansportfolio.vercel.app`.
- Same origin now: refresh cookie is `httpOnly; Secure; SameSite=Lax;
  Path=/api/auth` — no cross-site cookie, no third-party-cookie blocking.
- Atlas network access must allow `0.0.0.0/0` (Vercel egress IPs are
  dynamic); strong DB password + least-privilege user essential.
- Auto-seed on cold start: with `ADMIN_EMAIL` + `ADMIN_PASSWORD_HASH`
  (bcrypt hash only, never a plaintext password) set, the first API
  invocation creates the admin and inserts the default content
  sections, insert-only and race-safe (unique-index upserts). No local
  seed run and no seed endpoint. Logs show counts only
  (`bootstrap: admin created, content seeded 6 section(s)`).
- Insert-only means later cold starts never overwrite dashboard edits,
  and changing `ADMIN_PASSWORD_HASH` does NOT rotate an existing
  admin's password. To rotate, run `npm run seed:admin` locally once
  (secrets only in your terminal), which also revokes sessions.
  `npm run seed:content` remains available locally and is likewise
  insert-only.
- No `render.yaml` needed; delete it from the branch.

## API
- `GET /health`, `GET /api/health`
- `POST /api/auth/login` `{email,password}` → `{accessToken}` + refresh cookie. Access token 15 minutes, keep in memory only.
- `POST /api/auth/refresh` cookie → rotated refresh cookie + new access token. Reuse of an old refresh token revokes the whole session family.
- `POST /api/auth/logout`
- `GET /api/auth/me` Bearer access token
- `GET /api/content`, `GET /api/content/:section` public, ETag/cache headers
- `PUT /api/content/:section` Bearer, body `{data, expectedVersion?}`; sections: hero, personal, projects, skills, experience, services

All responses: `{success:true,data}` or the error envelope below.

## CMS content shapes

`PUT /api/content/:section` body is `{ data, expectedVersion? }`.
Validation is per-section (the URL section selects the schema):

| Section | `data` shape |
| --- | --- |
| `hero` | object: `name`, `work`, `country`, `description`, `profileImage` (WebP data URL or null), `resume` (PDF object or null) |
| `personal` | object: `introduction`, `skills` (string list), `projects`/`services`/`clients` (whole numbers), `aboutImage` (WebP data URL or null) |
| `projects` | array (1-100) of `{ title (required), type, link, description, demoUrl, repoUrl, image, imageAlt, outcome, tags[] }`; unknown fields are preserved |
| `services` | array (1-100) of `{ title (required), description (required), number, link }` |
| `experience` | array (1-100) of `{ company, role, duration (all required), description: string[] }` |
| `skills` | array (1-100) of `{ category (required), items: string[] (at least 1) }` |

Link fields accept any string up to 2000 chars, including `#`
placeholders and relative paths. Whole payload cap: 800KB.

Optimistic concurrency: send `expectedVersion` (the `version` from
`GET /api/content/:section`) and the save is an atomic compare-and-set;
a stale version returns `409 CONFLICT` with `currentVersion`. Omitting
it keeps the legacy unconditional save.

Cache policy: content GETs send
`Cache-Control: public, max-age=0, must-revalidate` with an ETag, so an
owner edit is visible on the next load and unchanged content costs a
304. Dashboard fetches use `cache: 'no-store'`. The homepage keeps a
localStorage first-paint cache (`portfolio-content-v2`, `{savedAt,
sections}`) that is always revalidated in the background and cleared
on dashboard save.

Skills seed: production was seeded with `skills: []`; bootstrap fills
the section from defaults only while it is still empty (idempotent,
never overwrites owner edits).

## Error envelope and codes

Every error: `{ success:false, error:{ code, message, details?,
requestId, currentVersion? } }`. `details` is a flat list of
`{ path, message }` with full paths (e.g. `data[1].title`,
"Project 2: project title is required"). Branch on `code`, never on
message text.

| HTTP | Code | Meaning |
| --- | --- | --- |
| 400 | `BAD_REQUEST` | Malformed JSON body |
| 401 | `UNAUTHORIZED` | Missing/invalid credentials or token |
| 401 | `SESSION_EXPIRED` | Access/refresh token expired or session revoked |
| 403 | `FORBIDDEN` | Origin not allowed by CORS |
| 404 | `NOT_FOUND` | Unknown route or content section |
| 409 | `CONFLICT` | Stale `expectedVersion` on save |
| 413 | `PAYLOAD_TOO_LARGE` | Body over the size limit |
| 422 | `VALIDATION_FAILED` | Field validation failed; see `details` |
| 429 | `RATE_LIMITED` | Too many requests; wait and retry |
| 503 | `DATABASE_UNAVAILABLE` | Database unreachable; retry shortly |
| 500 | `INTERNAL` | Unexpected server error (no internals leaked) |

## Tests

`npm test` (repo root) runs the server unit tests in `server/test/`
(validation schemas, error mapping, concurrency logic with an
in-memory model stand-in; no database needed).
