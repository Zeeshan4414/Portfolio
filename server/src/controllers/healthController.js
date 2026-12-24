import { connectDb, dbState } from '../config/db.js';
export async function healthController(req, res) { try { await connectDb(); } catch { await new Promise((resolve) => setTimeout(resolve, 300)); try { await connectDb(); } catch { /* report degraded below */ } }
  const db = dbState();
  res.status(db === 'connected' ? 200 : 503).json({
    success: db === 'connected',
    data: { status: db === 'connected' ? 'ok' : 'degraded', db, uptimeSeconds: Math.round(process.uptime()) },
  });
}
