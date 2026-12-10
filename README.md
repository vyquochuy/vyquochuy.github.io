# Vy Quoc Huy — Portfolio & Knowledge Hub

Static-first personal engineering portfolio and technical blog built with **Astro 5**, **TypeScript (strict)**, **Tailwind CSS v4**, **MDX**, **Shiki**, **Pagefind**, and **Mermaid** (lazy-loaded only on pages with diagrams), targeting **Cloudflare Pages**.

## Prerequisites

- **Node.js**: `24` (pinned in [.nvmrc](.nvmrc); `engines.node >= 22.0.0`)
- **Package manager**: `npm`

## Quick Start

```powershell
npm ci
npm run dev
```

Note: Pagefind search indexes `dist/` after a production build (`astro build && pagefind --site dist`) and does not run in `astro dev`. To test search locally:

```powershell
npm run build
npm run preview
```

## Scripts

- `npm run dev` — Start local Astro dev server
- `npm run build` — Build static site into `dist/` and generate Pagefind index
- `npm run preview` — Preview the built static site locally
- `npm run check` — Run `astro check && tsc --noEmit`
- `npm test` — Run Node unit tests (`tests/*.test.ts`)
- `npm run verify` — Run post-build checks across `dist/` (links, assets, JSON-LD, draft exclusion, JS budgets)

## Project Structure

```text
src/
  components/       Reusable UI, MDX, search, TOC, and optional mascot modules
  config/site.ts    Centralized owner identity, links, skills, and education data
  content/
    projects/       Project MDX entries validated by Zod
    writing/        Article MDX entries validated by Zod
  data/             Structured data for /now/ and /uses/
  layouts/          BaseLayout, ProjectLayout, ArticleLayout
  pages/            Routes (/, /projects/, /writing/, /about/, /now/, /uses/, /rss.xml, /robots.txt, /404)
  styles/           Design tokens (tokens.css) and global/prose styles (global.css)
  utils/            Reading time, related article scoring, slug helper
public/             Static assets, SVG placeholders, default OG PNG, Cloudflare _headers
scripts/            Post-build verification script (verify-dist.mjs)
docs/               Architecture decisions, missing inputs, content guide, deployment & test docs
```

## Managing Content & Removing Placeholders

- See [docs/CONTENT_GUIDE.md](docs/CONTENT_GUIDE.md) for adding projects/articles and deleting the four `sample-*.mdx` fixtures.
- See [docs/MISSING_INPUTS.md](docs/MISSING_INPUTS.md) for pending owner assets (portrait photo, CV PDF, real project screenshots, mascot license/assets).
