import 'dotenv/config';
import { z } from 'zod';

const schema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().positive().default(5000),
  MONGODB_URI: z.string().min(1),
  JWT_ACCESS_SECRET: z.string().min(32),
  JWT_REFRESH_SECRET: z.string().min(32),
  JWT_ISSUER: z.string().default('zeeshan-portfolio-api'),
  JWT_AUDIENCE: z.string().default('zeeshan-portfolio-admin'),
  CORS_ORIGINS: z.string().default('http://localhost:3000'),
  COOKIE_SAMESITE: z.enum(['lax', 'strict', 'none']).default('lax'),
  // Optional auto-seed bootstrap (bootstrapService): when both are set,
  // the first cold start creates the admin insert-only. Hash only,
  // never a plaintext password. Absent = bootstrap skips admin creation.
  ADMIN_EMAIL: z.string().email().optional(),
  ADMIN_PASSWORD_HASH: z.string().optional(),
});

const parsed = schema.safeParse(process.env);
if (!parsed.success) {
  console.error('Invalid environment:', parsed.error.flatten().fieldErrors);
  throw new Error('Invalid server environment configuration');
}
if (parsed.data.JWT_ACCESS_SECRET === parsed.data.JWT_REFRESH_SECRET) {
  throw new Error('JWT access and refresh secrets must differ');
}
// Vercel serverless: frontend and API share one origin, so the refresh
// cookie is same-site and COOKIE_SAMESITE=lax (the default) is correct.

export const env = {
  ...parsed.data,
  isProduction: parsed.data.NODE_ENV === 'production',
  corsOrigins: parsed.data.CORS_ORIGINS.split(',').map((v) => v.trim()).filter(Boolean),
};
