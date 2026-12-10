# Missing Inputs & Owner Placeholders

Tracked per Honesty Rule #2 (`AGENTS.md`): missing information must remain clearly labeled rather than fabricated.

## Assets

- **Portrait photo**: None yet. Use a neutral placeholder on `/about/` (no AI-generated portrait).
- **CV PDF**: None yet. Reserve download location (e.g., `/cv/` or `/assets/cv.pdf`) with a disabled/pending state on `/about/`.
- **Project screenshots**: None provided yet. Inspect `discord-job-hunt`, `G-scores`, and `vyvychat` repositories in Phase 2 for verified screenshots, or use neutral placeholders.

## Project Verification Needed (Phase 2)

- **Job Hunter** (`https://github.com/vyquochuy/discord-job-hunt`): Verify actual current implementation of Python, FastAPI, TypeScript, PostgreSQL, Supabase, Redis, pgvector, SQLAlchemy, Docker before displaying each technology.
- **G-Scores** (`https://github.com/vyquochuy/G-scores`): Verify actual repository stack (FastAPI, React, Vite, TypeScript, Tailwind CSS, Supabase, Upstash) and dataset details before publishing.
- **VyvyChat** (`https://github.com/vyquochuy/vyvychat`): Verify actual implementation (TypeScript, Cloudflare Workers, Hono, D1, KV, Queues, Durable Objects, E2EE) and avoid claiming untested security properties.

## Page Inputs Needed (Phase 2)

- **Now (`/now/`) — Reading section**: None confirmed yet (use placeholder or omit section).
- **Uses (`/uses/`) — Editor & AI tools**:
  - Verify current editor setup (`VS Code` / other editors) before publishing.
  - Verify current AI tools usage (`OpenAI Codex`, `OpenCode`, `Gemini / Antigravity`) before publishing.

## Deployment & Domain (Phase 4)

- **GitHub repository**: `vyquochuy.github.io` is proposed; verify whether this repository already exists before creating or using it.
- **Cloudflare Pages project name**: `vyquochuy` (`https://vyquochuy.pages.dev`) is proposed; verify availability before deployment.
- **Final production `SITE_URL`**: Currently defaulting to `https://vyquochuy.pages.dev` until confirmed.

## Optional Mascot Companion (Phase 5)

- **Licensed mascot assets**: Owner to place verified assets in `/public/mascot/` alongside `docs/MASCOT_LICENSE.md` (see [docs/MASCOT_LICENSE.template.md](MASCOT_LICENSE.template.md)). Currently using an original minimal inline-SVG placeholder companion (`src/components/mascot/Mascot.astro`).
