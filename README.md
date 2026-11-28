# Bharat Taxi Service — bharattaxiservice.com

Vite + React + Tailwind, prerendered to static HTML for SEO and speed.

## Commands
- `npm run dev` — local dev server
- `npm run build` — client build + SSR build + prerender of every route into `dist/` (also writes `dist/sitemap.xml` and `dist/404.html`)

## Where things live
- `src/config/site.ts` — phone, WhatsApp, email, address (change once, updates everywhere)
- `src/data/vehicles.ts` — per-km rates (calculator, fare tables and route pages all read this)
- `src/data/landingPages.ts` — SEO route pages (title, meta, H1, content, FAQs, internal links). Add an entry here to add a new page; it is routed, prerendered and added to the sitemap automatically.
- `src/seo/meta.ts` — titles, descriptions, canonical and JSON-LD per route

## Deploy
Upload `dist/` to any static host. Each route is a real `/<slug>/index.html` file. `vercel.json` adds clean URLs and long-term caching for `/assets`.
