# Portfolio migration and responsive proof · 2027-01-01
Base: 1ecf47b7815674967d68b4a7f3f5d35eb4f51f2e. Owner request: adopt ARK-RWD-001 across products and remove Astro.
## Changes
Replace the previous framework with React static markup generated from the existing bilingual TypeScript data and shared TSX templates. esbuild bundles server-side rendering at build time; Sharp produces responsive WebP derivatives and preserves original image links. The shipped site is static HTML, CSS and vanilla scripts. No client React hydration or server needed. Keep the original data, public files, both languages, all 20 content pages and 15 redirect routes. Previously deployed experience/design-system routes returned 404; the new build contains their local route files, deployment still pending.
## Reproduced regression
In baseline Chromium at 320×568 CSS pixels, the project carousel on both home locales overlapped the Carnival title with its image by ~10 px. The horizontal viewport and nested fixed-height carousel also risked clipping. Change short/mobile viewports to an ordinary vertically scrollable list, preserve desktop carousel, use fluid type, measured sticky navigation, fit-first image dialogs and explicit zoom. No document-wide overflow hiding added as the remedy.
## Verified locally
- Original Astro build verified only to establish comparison: 20 content routes plus redirects; original 95 legacy files hash-identical.
- New native build: 20 pages, 15 redirects, 64 responsive source assets.
- 20 pages: heading/image-count parity against baseline; 0 missing local source/href/srcset references.
- Node policy scanner: zero tracked .astro sources, configs or dependencies found.
- Chromium headless: 200 page × viewport checks, 0 failures; both 320×568 regressions now pass. Exercised bilingual case stage anchor, modal fit-first/zoom/close, next project, mobile menu, work anchor, interactive chapter, design-system toggle, sample legacy redirects. Remote Google fonts were blocked for deterministic geometry; manual loaded-font, iOS Safari, Android Chrome, zoom and screen-reader tests remain pending.
- Hostinger preservation SHA-256 verification: 95 original archive files in public/legacy and 95 in dist/legacy passed.
No merge or production deployment included.
