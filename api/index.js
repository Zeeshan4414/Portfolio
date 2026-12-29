import { createApp } from '../server/src/app.js';
import { connectDb } from '../server/src/config/db.js';
import { ensureBootstrap } from '../server/src/services/bootstrapService.js';

// Vercel serverless entry: one function serves every /api/* route
// (vercel.json rewrites /api/(.*) here before the SPA fallback).
// The Express app and the Mongoose connection are created once per
// warm container and reused across invocations. Bootstrap auto-seeds
// the admin (from ADMIN_PASSWORD_HASH) and default content on cold
// start, insert-only, so no local seed run or seed endpoint is needed.
let app;

export default async function handler(req, res) {
  try {
    await connectDb();
  } catch (error) {
    // DB down at the serverless boundary: same JSON error envelope as
    // the API, never a platform HTML 500. Health reports degraded.
    console.error('database connection failed:', error.message);
    if (!res.headersSent) {
      res.statusCode = 503;
      res.setHeader('Content-Type', 'application/json');
      res.setHeader('Cache-Control', 'no-store');
      res.end(JSON.stringify({
        success: false,
        error: { code: 'DATABASE_UNAVAILABLE', message: 'Database unavailable, please try again shortly.' },
      }));
    }
    return undefined;
  }
  await ensureBootstrap();
  if (!app) app = createApp();
  return app(req, res);
}
