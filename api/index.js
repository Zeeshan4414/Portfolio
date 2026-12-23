import { createApp } from '../server/src/app.js';
import { connectDb } from '../server/src/config/db.js';

// Vercel serverless entry: one function serves every /api/* route
// (vercel.json rewrites /api/(.*) here before the SPA fallback).
// The Express app and the Mongoose connection are created once per
// warm container and reused across invocations.
let app;

export default async function handler(req, res) {
  await connectDb();
  if (!app) app = createApp();
  return app(req, res);
}
