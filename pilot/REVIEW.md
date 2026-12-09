# Pilot review — 2026-12-09

## Implemented

React + Vite, with static HTML prerendered for four routes. Real ArkansDS Button, LinkButton, Switch and Dialog imports; an isolated experimental Juan Carvajal theme. Experience keeps its heading visible while its nine entries scroll independently. Carnival retains four original process artifacts, contextual navigation, a modal image viewer, ES/EN and theme persistence.

## Verification performed

- ArkansDS token build and generated component styles succeeded at the pinned source commit. Upstream validation: 2,176 contrast checks, no failures. This result covers the upstream themes, not the experimental overrides.
- Pilot build and TypeScript checks pass. All four HTML routes contain the page content before JavaScript runs and carry noindex/nofollow.
- Browser: expanded an Experience item; scrolled the timeline while the heading stayed at y=207 on desktop and y=163.5 at 390×844. No horizontal page overflow at that mobile size.
- Browser: switched light→dark, navigated to Carnival, followed contextual section navigation, opened an original artifact, closed with Escape and verified focus returned to its trigger. Switched to English and returned to English Experience. No captured console errors during the case navigation check.
- Experimental text pairs: primary button text/orange 6.14:1; accent text/white 5.70:1; accent text/black 8.98:1. These are targeted checks, not a complete accessibility audit.
- Built client JavaScript: 118,989 bytes gzip in this iteration. Complete static preview: 1,464,005 bytes, including all responsive image sizes and fonts. These are artifact sizes, not Core Web Vitals measurements.

## Follow-up before deciding a full migration

1. Review this preview with the owner before adding more sections.
2. Split case/modal code by route and compare performance against the existing Astro site under the same network/device conditions. React adds client runtime cost; no performance improvement is claimed.
3. Register a real Juan Carvajal brand through ArkansDS's contract and validation workflow. The consumer adapter is deliberately temporary and does not expose high contrast or compact density.
4. Run manual VoiceOver/Safari and real touch-device checks; browser viewport emulation is not a substitute.
5. Add production SEO metadata, image dimension manifests to reserve layout space, full content migration, and navigation between every case only if the migration is approved.

The production root and main are outside the pilot. No central ArkansDS change or package publication is part of this experiment.
