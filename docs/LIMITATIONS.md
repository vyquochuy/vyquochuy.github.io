# Known Limitations & Future Improvements

## Current Limitations

1. **Placeholder Assets**: Portrait photo, CV PDF, and project screenshots currently use neutral SVG placeholders (`public/placeholders/`) or a disabled pending state (`/about/`).
2. **Sample Writing Fixtures**: Three generic sample articles and one draft fixture exist in `src/content/writing/` to exercise MDX, Mermaid, TOC, RSS, and Pagefind search; they should be deleted once real articles are published.
3. **Search Requires Production Build**: Pagefind indexes static HTML in `dist/` after `astro build`; interactive search does not return results during `astro dev`.
4. **CSP Inline Script Allowance**: `public/_headers` includes `'unsafe-inline'` in `script-src` and `style-src` to support Astro's synchronous zero-flash theme script, inline JSON-LD blocks, and Mermaid SVG styling. Moving to nonce-based or hashed CSP requires Edge middleware or build-time hash injection.
5. **Local `npm` Shadowing in Dev Environment**: On the author's local Windows setup, an older global `npm@10.2.4` in `%APPDATA%\npm` returned `E400` on Node v24; installs used Node v24's bundled `npm@11.13.0`.
6. **Mascot Placeholder**: Until licensed character artwork and `docs/MASCOT_LICENSE.md` are supplied by the owner, the Phase 5 companion uses an original minimal SVG whale placeholder.

## Future Improvements

- Replace SVG project placeholders with optimized responsive screenshots (`<Image>` / `<Picture>`) once captured.
- Upload CV PDF to `public/assets/cv.pdf` and flip `SITE.cv.available = true` in `src/config/site.ts`.
- Add CSP hash generation or Cloudflare Pages Functions if stricter script-src policies are desired later.
- Add real technical engineering notes and case studies in `src/content/writing/`.
