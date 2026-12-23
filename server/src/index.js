import { createApp } from './app.js';
import { connectDb } from './config/db.js';
import { env } from './config/env.js';
import { ensureBootstrap } from './services/bootstrapService.js';

await connectDb();
await ensureBootstrap();
const server = createApp().listen(env.PORT, () => {
  console.log(`Portfolio API listening on port ${env.PORT}`);
});
for (const signal of ['SIGTERM', 'SIGINT']) {
  process.on(signal, () => server.close(() => process.exit(0)));
}
