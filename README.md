# PhotoRoots

**PhotoRoots** is a premium, conversion-focused photography portfolio and marketing site built with [Next.js](https://nextjs.org/) (App Router). It is designed for photographers who want a luxury, cinematic web presence, strong SEO foundations, and **WhatsApp-first lead generation**—with a path to grow into a multi-photographer SaaS later.

---

## Table of contents

- [Overview](#overview)
- [Features](#features)
- [Tech stack](#tech-stack)
- [Requirements](#requirements)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Project structure](#project-structure)
- [Routes and pages](#routes-and-pages)
- [Customization](#customization)
- [SEO and analytics](#seo-and-analytics)
- [Building for production](#building-for-production)
- [Deployment](#deployment)
- [Roadmap](#roadmap)
- [Contributing](#contributing)
- [License](#license)

---

## Overview

PhotoRoots targets:

- **Portfolio showcase** — full-screen hero, masonry gallery with categories and mood filters, lightbox, and service-specific pages.
- **Lead generation** — floating WhatsApp button, quick contact form that opens WhatsApp with a pre-filled message, timed and exit-intent lead modal, and an interactive “build your package” estimator that deep-links to WhatsApp.
- **Storytelling and motion** — scroll-driven sections, Framer Motion transitions, dark/light theme.
- **SEO** — per-route metadata, canonical URLs, JSON-LD (`WebSite`, `LocalBusiness` / `ProfessionalService`), and a **Journal** (blog) section for long-form content.

Branding, city, WhatsApp number, and social URLs are centralized in `src/lib/site.ts` so you can re-skin the project for another photographer or tenant without hunting through components.

---

## Features

| Area | What’s included |
|------|------------------|
| **Home** | Cinematic hero slideshow, headline and CTAs (Book / WhatsApp), seasonal offer strip, featured services grid, masonry gallery + mood filters + lightbox, AI-style “curated picks” (heuristic ranking), package builder, scroll storytelling block, video section (YouTube embed when configured), testimonials, about block, quick contact form |
| **Portfolio** | Dedicated `/portfolio` page reusing the gallery experience |
| **Services** | Static generation for `/services/[slug]` (wedding, pre-wedding, personal, birthday, kitty, branding, model) with hero imagery and WhatsApp CTAs |
| **Blog** | `/blog` listing and `/blog/[slug]` posts (stubs ready for MDX or CMS) with optional `BlogPosting` JSON-LD |
| **Conversion** | Sticky WhatsApp FAB, 10s + exit-intent modal, growth / referral strip |
| **Theming** | Light / dark toggle with persistence (`localStorage`) |
| **Performance** | `next/image`, lazy loading on gallery tiles, Turbopack in dev |

---

## Tech stack

- **Framework:** Next.js 15 (App Router), React 19  
- **Language:** TypeScript  
- **Styling:** Tailwind CSS 3  
- **Animation:** Framer Motion  
- **Linting:** ESLint 9 + `eslint-config-next`  
- **Fonts:** `next/font` (Instrument Serif + DM Sans)

Optional integrations (via env): **Google Analytics 4**, **YouTube** showreel embed.

---

## Requirements

- **Node.js** 20.x or newer (LTS recommended)  
- **npm** 10+ (or compatible package manager)

---

## Getting started

### 1. Clone the repository

```bash
git clone <your-repository-url>.git
cd photoroots
```

### 2. Install dependencies

```bash
npm install
```

### 3. Environment variables

Copy the example file and edit values for your deployment:

```bash
cp .env.example .env.local
```

See [Environment variables](#environment-variables) for descriptions.

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_SITE_URL` | **Recommended** | Canonical site URL (e.g. `https://yourdomain.com`). Used for Open Graph, metadata base, and JSON-LD. |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Optional | Google Analytics 4 measurement ID (`G-XXXXXXXXXX`). If unset, analytics scripts are not injected. |
| `NEXT_PUBLIC_YOUTUBE_SHOWREEL_ID` | Optional | YouTube **video ID** only (not full URL). Powers the showreel iframe on the home page. |

All `NEXT_PUBLIC_*` variables are exposed to the browser; do not put secrets in them.

---

## Project structure

```text
photoroots/
├── .env.example          # Template for local / deployment env vars
├── next.config.ts        # Next.js config (e.g. remote image patterns)
├── tailwind.config.ts    # Theme extensions (fonts, colors, animations)
├── package.json
├── README.md             # This file
└── src/
    ├── app/              # App Router: layouts, pages, global CSS
    │   ├── layout.tsx
    │   ├── page.tsx      # Home page composition
    │   ├── globals.css
    │   ├── portfolio/
    │   ├── blog/
    │   └── services/
    ├── components/       # UI by domain
    │   ├── analytics/
    │   ├── conversion/   # WhatsApp float, lead modal
    │   ├── home/         # Hero, gallery, package builder, etc.
    │   ├── layout/       # Header, Footer
    │   ├── providers/
    │   └── seo/
    └── lib/              # Data and site config
        ├── site.ts       # Brand, SEO defaults, WhatsApp helper
        ├── services.ts   # Service list and slugs
        └── gallery.ts    # Gallery items, moods, categories
```

---

## Routes and pages

| Path | Description |
|------|-------------|
| `/` | Marketing home (all major sections) |
| `/portfolio` | Portfolio / gallery focus |
| `/services/[slug]` | Individual service landing (SSG) |
| `/blog` | Journal index |
| `/blog/[slug]` | Individual article (stub; plug in MDX/CMS) |

---

## Customization

1. **Brand, city, WhatsApp, socials** — Edit `src/lib/site.ts` (`SITE`, `WHATSAPP_PREFILL`, `whatsappHref`).  
   - WhatsApp uses E.164 in `SITE.whatsappE164` (e.g. India: `91` + 10-digit mobile).  
2. **Services** — Copy and images in `src/lib/services.ts`.  
3. **Gallery** — Items, alt text, categories, moods, and heuristic scores in `src/lib/gallery.ts`.  
4. **Remote images** — Allowed hosts are listed in `next.config.ts` under `images.remotePatterns`. Add your CDN or Cloudinary/S3 domain when you move off placeholders.  
5. **Video** — Set `NEXT_PUBLIC_YOUTUBE_SHOWREEL_ID` in `.env.local`.

---

## SEO and analytics

- **Metadata:** `src/app/layout.tsx` defines default `title`, `description`, `keywords`, Open Graph, Twitter card, and `robots`. Child routes override via `generateMetadata` where implemented.  
- **Structured data:** `src/components/seo/JsonLd.tsx` emits JSON-LD for `WebSite` and `LocalBusiness` / `ProfessionalService`. Blog stubs can emit `BlogPosting` (see `src/app/blog/[slug]/page.tsx`).  
- **Analytics:** `src/components/analytics/GoogleAnalytics.tsx` loads GA4 when `NEXT_PUBLIC_GA_MEASUREMENT_ID` is set.

For production, submit the sitemap and verify **Google Search Console**; align JSON-LD address and NAP with your **Google Business Profile**.

---

## Building for production

```bash
npm run build
npm run start
```

- `npm run build` — Optimized production build and static generation where applicable.  
- `npm run start` — Serves the built app (run after `build`).  
- `npm run lint` — ESLint using Next.js rules.

---

## Deployment

**Frontend (recommended):** [Vercel](https://vercel.com/) connected to this Git repository.

1. Import the repo in Vercel.  
2. Set environment variables in the Vercel project settings (same names as `.env.example`).  
3. Ensure `NEXT_PUBLIC_SITE_URL` matches your production domain.  
4. Deploy; preview deployments run on every branch/PR by default.

**Media and API (future):** A typical production stack pairs this Next app with **PostgreSQL** (e.g. AWS RDS), **object storage** (AWS S3 or Cloudinary), and an API (**NestJS** or serverless handlers) for leads, uploads, and multi-tenant SaaS data—without exposing secrets to the client.

---

## Roadmap

Ideas aligned with the original product vision (not all are implemented yet):

- NestJS (or similar) API + PostgreSQL for leads and tenants  
- Admin UI for gallery, services, and blog content  
- MDX or headless CMS for the Journal  
- WhatsApp Cloud API for server-side notifications  
- GSAP / ScrollTrigger for a dedicated long-scroll product story  
- Image pipeline (S3 + CDN) and automated WebP/AVIF derivatives  

---

## Contributing

1. Fork or branch from `main` (or your default branch).  
2. Make focused commits with clear messages.  
3. Run `npm run lint` and `npm run build` before opening a pull request.  
4. Describe **what** changed and **why** in the PR description.


---

## Support

For deployment or customization issues, refer to the [Next.js documentation](https://nextjs.org/docs) and the inline comments in `src/lib/site.ts` and `next.config.ts`.
