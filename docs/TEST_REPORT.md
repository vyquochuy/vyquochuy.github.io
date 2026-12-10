# Test & Verification Report

All numbers and statuses below come directly from executed commands and browser audits on the built preview (`dist/`). Checks that could not be executed in this environment are explicitly marked **NOT RUN**.

## Automated Checks

| Check | Command | Result |
| --- | --- | --- |
| Unit tests (`reading-time`, `related`) | `npm test` (`node --test tests/*.test.ts`) | **4/4 passed** (2 suites, 0 failed) |
| TypeScript & Astro diagnostics | `npm run check` (`astro check && tsc --noEmit`) | **0 errors, 0 warnings** (46 files; 1 hint on `document.execCommand` clipboard fallback) |
| Production static build + Pagefind | `npm run build` (`astro build && pagefind --site dist`) | **20 HTML pages + Pagefind index** (6 pages, 573 words indexed); `rss.xml`, `robots.txt`, `sitemap-index.xml`, `_headers` present |
| Post-build integrity (`verify-dist.mjs`) | `npm run verify` | **PASSED across 20 HTML files** (0 broken internal links, 0 missing assets, valid JSON-LD, 0 draft leaks) |
| Invalid project frontmatter rejection | Temporary `_invalid-test.mdx` -> `npm run build` | **Failed as expected** (`InvalidContentEntryDataError`, exit `1`; fixture deleted) |
| Mascot clean-removal build | Removed `<Mascot />` from `BaseLayout.astro` -> `astro check && astro build` | **PASSED** (`mascot_removed_check=0`, `mascot_removed_build=0`, 20 pages; restored afterward) |
| Clean install from scratch (`rm -rf node_modules dist && npm ci && npm run build`) | — | **NOT RUN** (skipped destructive `node_modules` wipe in final pass because global `npm@10.2.4` shadows Node v24's `npm@11.13.0`; `node "C:\Program Files\nodejs\node_modules\npm\bin\npm-cli.js" install` succeeded cleanly) |

## Client JS Gzipped Budgets (`dist/`)

Measured by `scripts/verify-dist.mjs` (excluding fonts):

| Route | External JS (gzip) | Inline JS (gzip) | Total JS (gzip) | Budget Target |
| --- | --- | --- | --- | --- |
| `/` (`index.html`) | 0 B | 2,933 B | **2,933 B** | `<= 15 KB` (Phase 1) + `<= 5 KB` Mascot (+703 B over Phase 4) |
| `/projects/` | 0 B | 3,519 B | **3,519 B** | Minimal |
| `/writing/` | 0 B | 2,933 B | **2,933 B** | Minimal |
| `/about/` | 0 B | 3,465 B | **3,465 B** | Minimal |
| Non-Mermaid article (`sample-idempotent-http-apis`) | 0 B | 4,244 B | **4,244 B** | `<= 40 KB` |
| Mermaid article (`sample-structured-tool-calling-flow`) | 1,233 B loader (+ lazy dynamic `mermaid` chunks) | 4,249 B | **5,482 B** initial | Lazy-loaded only on diagram pages |

## Browser, Lighthouse & Performance Verification (`npm run preview`)

Executed via Chrome DevTools MCP (`lighthouse_audit` mobile + `performance_start_trace`):

| Route / Theme | Accessibility | Best Practices | SEO | Agentic Browsing | Failed Audits |
| --- | --- | --- | --- | --- | --- |
| `/` (dark) | **100** | **100** | **100** | **100** | 0 (53 passed) |
| `/` (light) | **100** | **100** | **100** | **100** | 0 (53 passed) |
| `/projects/` (dark) | **100** | **100** | **100** | **100** | 0 (56 passed) |
| `/projects/job-hunter/` (dark) | **100** | **100** | **100** | **100** | 0 (53 passed) |
| `/writing/` (dark) | **100** | **100** | **100** | **100** | 0 (51 passed) |
| `/writing/sample-structured-tool-calling-flow/` (dark, Mermaid) | **100** | **100** | **100** | **100** | 0 (55 passed) |
| `/about/` (dark) | **100** | **100** | **100** | **100** | 0 (54 passed) |

- **Numeric Lighthouse Performance score (0–100)**: **NOT RUN** — Chrome DevTools MCP's `lighthouse_audit` explicitly excludes the Performance category; Core Web Vitals were measured directly via `performance_start_trace` instead:
  - `/` (`index.html`): **LCP = 127 ms** (TTFB 6 ms, Render delay 121 ms), **CLS = 0.00**.
  - `/writing/sample-idempotent-http-apis/`: **LCP = 153 ms** (TTFB 8 ms, Render delay 145 ms), **CLS = 0.00**.

## Interactive & Responsive Checks

- **Theme persistence**: Dark default; toggling to light persisted `theme=light` in `localStorage` and restored `data-theme="light"` on reload with no flash.
- **Mobile nav drawer**: Tested at mobile viewport; opening moves focus to close button (`aria-expanded="true"`), `Shift+Tab` wraps inside drawer, `Escape` closes and restores focus to `#mobile-nav-open`.
- **Pagefind SearchDialog**: Verified lazy load on open; query `"idempotency"` returned 1 result (`/writing/sample-idempotent-http-apis/`); query `"zzzznonexistent"` rendered `"No results found for \"zzzznonexistent\"."`.
- **Article reading width, Copy button & Mermaid**: `.prose-article` measured `720 px` at `1440 px` viewport; clicking `.code-copy-btn` updated text to `"Copied"` and populated `#copy-live-region`; Mermaid rendered inline `<svg>` on `sample-structured-tool-calling-flow`.
- **Mascot companion**: Verified `prefers-reduced-motion: reduce` kept mascot disabled by default (`stage.hidden === true`); toggling ON persisted `mascot_enabled=true` across reload, click switched `data-state` to `"happy"`, and bounding-box check confirmed zero overlap with `.prose-article` and desktop TOC at `1440 px`.
- **Responsive horizontal overflow**: `scrollWidth <= clientWidth` verified at `500 px` (Chrome minimum desktop window width when requesting `360 px`), `768 px`, `1024 px`, and `1440 px`, plus `412 px` mobile emulation across Lighthouse runs. Exact `360 px` non-overflow was **NOT RUN** in standalone Chrome window due to Windows Chrome minimum window width (`500 px`).

## WCAG 2.2 AA Token Contrast Audit

- **Dark theme** (`#0B1020` base, `#111A2E` surface, `#1A2740` elevated):
  - `--text-primary` (`#F0F4FF`): `17.21` / `15.76` / `13.56` — **PASS AA**
  - `--text-secondary` (`#A6B2CC`): `8.89` / `8.14` / `7.00` — **PASS AA**
  - `--text-muted` (`#8292B0`, adjusted from `#71809E`): `6.03` / `5.52` / `4.75` — **PASS AA**
  - `--accent-soft` (`#8BA6FF`): `8.11` / `7.43` / `6.39` — **PASS AA**
  - `--accent-highlight` (`#B8CCFF`): `11.83` / `10.83` / `9.32` — **PASS AA**
  - `#FFFFFF` on `--accent-interactive` (`#3964FE`): `4.74` — **PASS AA**
- **Light theme** (`#F8FAFC` base, `#FFFFFF` surface, `#EEF2F8` elevated):
  - `--text-primary` (`#0F172A`): `17.06` / `17.85` / `15.89` — **PASS AA**
  - `--text-secondary` (`#334155`): `9.90` / `10.35` / `9.22` — **PASS AA**
  - `--text-muted` (`#52607A`): `6.06` / `6.34` / `5.64` — **PASS AA**
  - `--accent-primary` (`#2F4FE0`): `6.05` / `6.33` / `5.64` — **PASS AA**
  - `--accent-interactive` (`#2340C8`): `7.61` / `7.96` / `7.08` — **PASS AA**
