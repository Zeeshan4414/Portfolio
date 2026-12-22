# Zeeshan Ahmad — Portfolio

Premium, stylish personal portfolio for **Zeeshan Ahmad**, Junior MERN
Stack Developer at XCATALYST, based in Punjab, Pakistan.

**Live:** https://zeeshansportfolio.vercel.app

## Tech stack

- React 18 + Vite 5
- Tailwind CSS 3
- Framer Motion (Motion) — self-made animation system, reduced-motion aware
- React Router — public site + lazy-loaded admin panel
- Firebase Auth — admin sign-in
- EmailJS — contact form delivery
- Deployed on Vercel

## Features

- Editorial, premium design system with light/dark themes and an
  accent colour switcher (Indigo / Emerald / Rose)
- Animated hero, tech marquee, bento About, Build Your Stack picker,
  scroll-linked experience timeline, project showcase
- Premium admin panel (login + dashboard forms) behind Firebase Auth,
  code-split from the public bundle
- SEO: canonical, Open Graph/Twitter cards, JSON-LD, sitemap, robots

## Getting started

```bash
git clone https://github.com/Zeeshan4414/Portfolio.git
cd Portfolio
npm install
cp .env.example .env   # fill in EmailJS values
npm run dev            # http://localhost:3000
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | EmailJS service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key (never the private key) |

Set the same variables in Vercel for Production and Preview.
`VITE_*` values are embedded at build time; protect the EmailJS
account by restricting allowed origins in its dashboard.

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development server (port 3000) |
| `npm run lint` | ESLint |
| `npm run build` | Lint, then production build |
| `npm run preview` | Preview the production build |

## Project structure

```
src/
  components/   layout + shared UI
  features/     portfolio sections, auth, dashboard
  lib/          shared motion variants
  pages/        route-level pages
  services/     Firebase + EmailJS service modules
```

## Contact

- Email: zeeshanahmad4414@gmail.com
- GitHub: https://github.com/Zeeshan4414
