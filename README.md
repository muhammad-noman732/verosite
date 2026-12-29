# VeroSite — Construction Operations & Site Intelligence

Production-ready **Next.js 16 (App Router)** + **Tailwind CSS v4** marketing and product showcase website for a construction daily operations dashboard.

## Architecture Highlights

- **100% Server-Side Rendered (SSR)**: Zero `'use client'` directives across all pages and sections. Navigation drawers, FAQ accordions, subtle page-load animations, and the demo inquiry form (powered by a Next.js Server Action) work purely via server-rendered HTML and CSS for maximum SEO and performance.
- **Centralized Global Styling**: All colors, surfaces, hairline borders, spacing (`8px / 16px / 24px / 32px / 48px / 64px / 96px`), and typography tokens live in `src/app/globals.css`. Change the entire color scheme or padding rhythm from one place.
- **Decoupled Content Constants**: Zero hardcoded copy in JSX. Every headline, module, board card, testimonial, process step, FAQ, and SEO metadata tag lives in `src/constants/`.
- **Complete SEO**: Per-page Next.js `Metadata` (`title`, `description`, OpenGraph, Twitter), `src/app/sitemap.ts`, `src/app/robots.ts`, `next/font/google`, and optimized `next/image` assets.

## Pages Included

- `/` — Home (Hero + live dashboard telemetry preview, metrics strip, platform story, 6 operational modules, 4-step process, field testimonials, CTA)
- `/boards` — Site Boards & Modules (Full 4-column trade Kanban board preview, 6 module deep-dives, role-based views)
- `/process` — How It Works & Deployment Process (4-phase rollout timeline, A Day on Site operational cadence, native SSR FAQ accordion)
- `/about` — About the Studio (Story, Mission & Vision, 6 core principles, studio & leadership note)
- `/contact` — Book a Demo & Contact (Direct channels, next steps, Server Action demo request form)

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

> Note: `package.json` pins `"volta": { "node": "20.20.2" }` so Node 20 is automatically used with Next.js 16.
