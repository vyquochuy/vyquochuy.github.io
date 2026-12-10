# Architectural & Implementation Decisions

## Phase 1 — Foundation & Layout

1. **Static Astro 5 Architecture (`output: 'static'`)**
   - Chose Astro 5 with `@astrojs/mdx`, `@astrojs/sitemap`, `typescript` (`astro/tsconfigs/strict`), and `lucide-astro` for build-time SVG icons (zero client JS for icons).
   - Configured `trailingSlash: 'always'` in `astro.config.mjs` so canonical URLs and route links (`/`, `/projects/`, `/writing/`, `/about/`, `/now/`, `/uses/`) remain consistent across local preview and Cloudflare Pages.

2. **Tailwind CSS v4 via `@tailwindcss/vite` + CSS Variable Tokens**
   - Mapped `src/styles/tokens.css` custom properties into Tailwind v4 `@theme inline` inside `src/styles/global.css`.
   - Dark theme is the `:root` default (`#0B1020`, `#111A2E`, `#1A2740`, `#F0F4FF`, `#A6B2CC`, `#71809E`, `#4D6BFE`); `[data-theme='light']` defines a high-contrast editorial light theme (`#F8FAFC`, `#FFFFFF`, `#EEF2F8`, `#0F172A`, `#334155`, `#52607A`, `#2F4FE0`).
   - Kept exact dark-mode token hex values from `AGENTS.md`, with one WCAG 2.2 AA adjustment in Phase 4: `--text-muted` was updated from `#71809E` to `#8292B0` so muted text passes `>= 4.5:1` on `--bg-base` (`6.03:1`), `--bg-surface` (`5.52:1`), and `--bg-elevated` (`4.75:1`), whereas `#71809E` measured `4.36:1` on surface and `3.75:1` on elevated.
   - Filled primary buttons use `--accent-interactive` (`#3964FE` in dark, `#2340C8` in light) with `#FFFFFF` text so contrast passes WCAG AA (`4.74:1` in dark vs `4.33:1` on `#4D6BFE`), while `--accent-primary` (`#4D6BFE`) is reserved for borders, eyebrow accents, and non-text highlights.
   - Added a minimal inline-branded `public/favicon.svg` so browsers and Lighthouse do not hit a 404 on `/favicon.ico`.

3. **Zero-Flash Theme Persistence**
   - Placed a synchronous `<script is:inline>` in `<head>` of `BaseLayout.astro` to read `localStorage.getItem('theme')` (defaulting to `'dark'`) and set `data-theme` and `color-scheme` on `<html>` before first paint.
   - Wrapped `localStorage` access in `try/catch` so restricted browser contexts never throw.

4. **Self-Hosted Typography & Zero-CLS Font Strategy**
   - Installed `@fontsource/manrope`, `@fontsource/inter`, and `@fontsource/jetbrains-mono` with `font-display: swap` (bundled by `@fontsource`).
   - Preloaded Latin primary weights (`inter-latin-400-normal.woff2`, `manrope-latin-700-normal.woff2`) in `<head>` and added metric-adjusted fallback `@font-face` rules (`Inter Fallback`, `Manrope Fallback`, `JetBrains Mono Fallback`).

5. **Site URL & Environment Handling**
   - `astro.config.mjs` reads `process.env.SITE_URL` with fallback `'https://vyquochuy-portfolio.pages.dev'` until the Cloudflare Pages project is created and confirmed.

6. **Tooling & Workspace Notes**
   - An older global `npm@10.2.4` in `%APPDATA%\npm` returned `E400` on Node v24 in this environment; dependencies were installed cleanly using Node v24's bundled `npm@11.13.0` (`C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js`).
   - Left `AGENTS.md` untouched despite its leftover lines 53–56 (`Next.js 15 / pnpm`), following the Astro + `npm` specification in `AGENTS.md` Fixed Decisions and `promts/`.
   - Owner confirmed Phase 2 will include **3 projects** (`Job Hunter`, `G-Scores`, `VyvyChat`); `AI-Vtube` from `promt-1.md` is excluded per Honesty Rules.
