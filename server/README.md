# Zeeshan Portfolio API

Node.js + Express + MongoDB Atlas backend for JWT admin auth and dashboard CMS content. Stage 1 backend only; frontend integration is Stage 2.

## Local setup
1. Create a free MongoDB Atlas M0 cluster, database user, and network access entry. For Render free (dynamic egress IPs) Atlas network access generally must allow `0.0.0.0/0`; use a strong unique DB password and least-privilege user.
2. Copy `.env.example` to `.env`, fill values. Generate two different 32+ char JWT secrets.
3. `npm install`
4. `npm run seed:admin` with `ADMIN_EMAIL` plus `ADMIN_PASSWORD_HASH` (preferred) or temporary `ADMIN_PASSWORD`.
5. `npm run seed:content`
6. `npm run dev`

## Render free setup
- Blueprint: repo-root `render.yaml`, root directory `server`, health check `/health`.
- Set `MONGODB_URI`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH` in Render Environment. JWT secrets can be Render-generated.
- `CORS_ORIGINS=https://zeeshansportfolio.vercel.app` (add preview origin only deliberately; exact match, no wildcard with credentials).
- `COOKIE_SAMESITE=none` in production because frontend (Vercel) and API (Render) are cross-site; cookie is `httpOnly; Secure; SameSite=None; Path=/api/auth`.
- Free services sleep after inactivity; first request can take about a minute. Frontend must use bundled-data fallback and show admin waking state.

## API
- `GET /health`, `GET /api/health`
- `POST /api/auth/login` `{email,password}` → `{accessToken}` + refresh cookie. Access token 15 minutes, keep in memory only.
- `POST /api/auth/refresh` cookie → rotated refresh cookie + new access token. Reuse of an old refresh token revokes the whole session family.
- `POST /api/auth/logout`
- `GET /api/auth/me` Bearer access token
- `GET /api/content`, `GET /api/content/:section` public, ETag/cache headers
- `PUT /api/content/:section` Bearer, body `{data}`; sections: hero, personal, projects, skills, experience, services

All responses: `{success:true,data}` or `{success:false,error:{message,details?}}`.
