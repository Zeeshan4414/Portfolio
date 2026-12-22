import { dbState } from '../config/db.js';
export function healthController(req, res) {
  const db = dbState();
  res.status(db === 'connected' ? 200 : 503).json({
    success: db === 'connected',
    data: { status: db === 'connected' ? 'ok' : 'degraded', db, uptimeSeconds: Math.round(process.uptime()) },
  });
}
