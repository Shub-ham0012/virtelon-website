# Virtelon — Website

Marketing website for **Virtelon Private Limited** — a founder-led software & AI studio.
Static site. Vercel serves the prebuilt `hostinger-dist/` folder as it is (see `vercel.json`).

## Site v2 (Dec 2026)
- Source: `site/build.mjs` (layout + page content), `site/site.css`, `site/site.js`.
- `npm run build` writes the 8 main pages into `hostinger-dist/`. Commit the output.
- `npm run seo:audit` builds, serves locally and checks titles, canonicals, H1s, links and redirects.
- The three free-tool pages, `vercel.json` redirects and the Google verification file are not touched by the build.
- The old single-file site (`index.html` in the repo root, `npm run build:legacy`) is kept for reference only. Do not run the legacy build: it overwrites the v2 pages.

## Pages
- `index.html` — home + Solutions / Industries / Work / Products / Company (client-side routing)
- `tools.html` — Free Tools hub
- `whatsapp-tool.html` — WhatsApp link & QR generator
- `roi-calculator.html` — Missed-lead cost calculator

## Deploy
Any static host. On Netlify: connect this repo (publish directory = root) or drag the folder to app.netlify.com/drop.

© 2026 Virtelon Private Limited · CIN U63122BR2025PTC073368
