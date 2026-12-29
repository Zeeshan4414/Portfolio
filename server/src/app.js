import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import { env } from './config/env.js';
import apiRoutes from './routes/index.js';
import { healthController } from './controllers/healthController.js';
import { apiLimiter } from './middleware/rateLimit.js';
import { notFoundHandler, errorHandler } from './middleware/error.js';
import { requestId } from './middleware/requestId.js';

export function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1); // Vercel proxy; needed for rate-limit IP + secure cookies.
  app.use(requestId);
  app.use(helmet());
  app.use(cors({
    origin(origin, callback) {
      // Non-browser clients have no Origin; browser origins must match exactly.
      if (!origin || env.corsOrigins.includes(origin)) return callback(null, true);
      return callback(new Error('Origin not allowed by CORS'));
    },
    credentials: true,
    methods: ['GET', 'PUT', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'If-None-Match'],
    exposedHeaders: ['ETag'],
  }));
  app.use(express.json({ limit: '800kb' }));
  app.use(cookieParser());
  app.get('/health', healthController);
  app.use('/api', apiLimiter, apiRoutes);
  app.use(notFoundHandler);
  app.use(errorHandler);
  return app;
}
