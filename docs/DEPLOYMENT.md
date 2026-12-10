# Deployment Guide (GitHub -> Cloudflare Pages)

This site is configured for static deployment (`output: 'static'`) on **Cloudflare Pages**.

> [!IMPORTANT]
> Do not assume `vyquochuy.github.io` works as a Cloudflare custom domain without DNS configuration, and verify repository/project name availability before creating them.

## Build Configuration

- **Framework preset**: `Astro` (or `None` with custom build command)
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Node.js version**: `24` (reads [.nvmrc](../.nvmrc), or set `NODE_VERSION=24` in Cloudflare Pages environment variables)

## Environment Variables (No Secrets Required)

| Variable | Required | Default | Purpose |
| --- | --- | --- | --- |
| `SITE_URL` | Recommended | `https://vyquochuy-portfolio.pages.dev` | Canonical URLs, `sitemap-index.xml`, `robots.txt`, and RSS links |
| `NODE_VERSION` | Optional if `.nvmrc` is honored | `24` | Ensures Cloudflare Pages uses Node 24 LTS |

## Expected URL Pattern

- Default Cloudflare Pages preview/production URL pattern for proposed project name `vyquochuy-portfolio`:
  `https://vyquochuy-portfolio.pages.dev`
- Once created, set `SITE_URL` in Cloudflare Pages **Settings -> Environment variables** and trigger a rebuild so canonical tags, RSS, and sitemap reflect the exact URL.

## Security & Caching Headers

`public/_headers` is copied automatically to `dist/_headers` and configures:
- Strict `Content-Security-Policy` compatible with Astro's inline theme/JSON-LD scripts, Pagefind WASM (`'wasm-unsafe-eval'`), and Mermaid inline styles
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Cache-Control: public, max-age=31536000, immutable` for `/_astro/*`

## Step-by-Step Setup

1. Create or confirm the target GitHub repository (`vyquochuy.github.io` or dedicated portfolio repo) and push the reviewed local commits.
2. In the Cloudflare Dashboard, go to **Workers & Pages -> Create -> Pages -> Connect to Git**.
3. Select the repository and configure:
   - Production branch: `main` (or `master`)
   - Build command: `npm run build`
   - Build output directory: `dist`
4. Add `SITE_URL` and `NODE_VERSION=24` under Environment Variables.
5. Deploy and verify `/`, `/projects/`, `/writing/`, `/about/`, `/rss.xml`, `/robots.txt`, `/sitemap-index.xml`, and Search (`Ctrl/Cmd+K`).
