# React + ArkansDS pilot

Isolated experiment on `codex/react-arkansds-pilot`. Production Astro remains unchanged.

Scope: Experience (nine expandable career entries, pinned heading and internal scrolling) and the Carnival case (four original process artifacts, contextual navigation and accessible image dialog), Spanish/English and light/dark.

## Provenance

- Portfolio baseline: `e648055d5ddf44fb54327f921ae5d1d62781be7c`.
- ArkansDS: `b1ce3532f7a6e4a5714186d43900495bd321ec3b`, contract 1.7.0, local packages 0.0.0.
- Actual ArkansDS Button, LinkButton, Switch and Dialog; React Aria semantics and Panda-generated styles.
- The consumer theme adapts compiled SKD reference tokens to `juan-carvajal`; `src/brand.css` adapts neutral surfaces and action colors for this preview. This is experimental, not a new approved central brand. Only standard contrast and comfortable density are exposed.
- Existing career dates and project claims are retained. Images are resized/compressed from originals, not generated.

## Build

Requires Node 24 and npm 11. Access to the private ArkansDS repository is required. No private package source or archive is committed here.

1. Check out ArkansDS at the pinned commit above in a separate directory.
2. There run `npm ci`, `npm run build:tokens`, `npm run generate:components`, `npm run release:pack`.
3. In `pilot/`, create `vendor/`; use `npm pack <ArkansDS>/.release/node_modules/@arkansds/react --pack-destination vendor` and the equivalent tokens command.
4. Run `npm ci` in `pilot/`.
5. Set `ARKANSDS_DIR` to that checkout and `ASSET_RUNTIME` to a package.json whose dependencies include sharp (the Astro project's installed dependencies), then run `node scripts/prepare-assets.mjs`.
6. Run `npm run build`; `npm run preview` serves the static output at `/piloto-react/`.

The four routes are prerendered; the preview uses noindex/nofollow. The compiled client has no sourcemaps. Only `dist/` is uploaded under `/piloto-react/`, never at the domain root.

## Deliberately outside this pilot

Full portfolio migration, central ArkansDS brand registration, registry publication, production switch and main merge. No Node server is required for the static build. Review motion, mobile Safari/VoiceOver and performance before any migration decision.
