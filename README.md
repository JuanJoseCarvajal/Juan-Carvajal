# Juan Carvajal — Portfolio
Static, bilingual portfolio: React + TypeScript rendered at build time with esbuild, Sharp for responsive WebP assets, vanilla browser scripts. No framework runtime or client hydration is needed on Hostinger. The active site does not depend on Astro.
## Local development (Node 24 recommended)
```sh
npm ci
npm run dev
```
Re-run the build after source changes. Preview and deployment:
```sh
npm run build
npm run preview
```
Deploy only the resulting `dist/` to the static host. Includes 20 bilingual pages and 15 legacy redirects; existing original archive remains unchanged. Contact prepares an email in the visitor's mail application; no server-side submission.
## Source
- `src/components/*.tsx` and `src/layouts/Layout.tsx`: shared templates, data-driven case studies and layouts.
- `src/data/`: existing project, process, localized content, career and certification datasets.
- `src/build.tsx`: route inventory, redirects and static rendering.
- `src/lib/media.tsx`: deterministic responsive media variants and original-artifact links.
- `public/`: theme, interaction scripts and immutable `legacy/` archive.
## Quality gates
ArkansDS ARK-RWD-001, version 1.0.0. No new or existing Astro dependencies in active code/lock/config. Test all routes at the canonical test matrix, plus viewer and navigation.
```sh
npm run check:policy
npm run build
python3 scripts/verify-hostinger-archive.py --build
npx playwright install chromium
npm run test:responsive
```
Evidence: `test-results/responsive.json`. Manual Safari/iOS, Android, text zoom and loaded-font validation remain required.
