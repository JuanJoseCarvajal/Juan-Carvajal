# Full portfolio pilot review — 2026-12-09

18 complete static routes: home and eight case studies in Spanish/English. Original portfolio markup/styles ported to React. Advarra adds five actual Figma exports and user-supplied role copy. Main and production root remain outside the deployment scope.

## Checks completed

- TypeScript and production client/SSR builds pass. No missing-key warnings.
- Route checker: 18 pages, one H1 each, noindex, every internal URL/anchor/image/script/style/PDF resolves inside the pilot.
- Geometry comparison at 1280×800 against the Astro reference: header 73.640625px, hero H1 186.53125px, Experience heading 176.359375px and content region 465.640625px match; inspected text colors and font sizes match. All seven sections equal viewport height.
- Desktop: section navigation, career accordion, internal scrolling with title pinned, certifications 01→02, projects 01→02, Advarra entry from slider.
- Case flow: contextual stage jump, token overlay, Escape closes and restores focus, ES→EN preserves #stage-3, back to English home.
- Mobile 390×844: menu opens/closes through a section link, service CTA preselects Design systems, invalid contact submission is blocked, light theme. All 16 case routes render their H1, four process stages and overlay without page-level horizontal overflow. No captured console errors.
- Contact script executed in isolation in ES/EN: correct brief text and focus, mailto recipient/subject/body encoding, clipboard action. No email application or external transmission.
- Full-resolution images retain source proportions; 69 image sources with responsive variants.

## Limits

Native mailto contact preserves the existing flow; no actual email is sent by the test. Real-device Safari, VoiceOver and a formal accessibility/performance audit have not been run. Component-wide ArkansDS adoption is not part of this visual-parity port; its isolated token adapter remains available and primary actions use it. No claim of pixel-diff equivalence across every viewport is made.
