import mongoose from 'mongoose';
import { env } from './env.js';

// Serverless-safe connection cache: Vercel reuses warm containers, so
// keep one Mongoose connection (and one in-flight connect promise) on
// globalThis instead of opening a new connection per invocation.
const cache = globalThis.__portfolioMongoose ?? { conn: null, promise: null };
globalThis.__portfolioMongoose = cache;

export async function connectDb() {
  if (cache.conn && mongoose.connection.readyState === 1) return cache.conn;
  if (!cache.promise) {
    mongoose.set('strictQuery', true);
    cache.promise = mongoose
      .connect(env.MONGODB_URI, {
        serverSelectionTimeoutMS: 10000,
        maxPoolSize: 5, // small pool: many short-lived containers, Atlas M0 caps connections
      })
      .then((m) => {
        cache.conn = m;
        return m;
      })
      .catch((error) => {
        cache.promise = null; // allow the next invocation to retry
        throw error;
      });
  }
  return cache.promise;
}

export function dbState() {
  return ['disconnected', 'connected', 'connecting', 'disconnecting'][mongoose.connection.readyState] || 'unknown';
}
