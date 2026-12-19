# Changelog

## 0.4.0 — 2026-12-19

- [Visual release notes](site/public/releases/v0.4.0/release-notes.md) with before and after images, package and component sizes, upgrade guidance and commit history.
- Updated the artwork and registration rendering for all 50 states and DC. Added New York’s Empire Gold and Empire Blue and White designs, `variant`, `getPlateVariants` and `PLATE_VARIANT_LOADERS`.
- Added a coverage map, public release timelines and a local commit player in the workshop.
- Added `PLATE_LOADERS`, one dynamic import per state for `React.lazy`.
- `LicensePlate`'s `state` prop autocompletes state codes and still accepts any string.
- Removed the unused Playfair Display and Sanchez fonts and their CSS variables from `platekit/fonts.css`.
- Added oxlint to `bun run check` and an `engines` field (Node 20 or later).

## 0.1.0

Initial release: 50 states and the District of Columbia, server rendering, optional font stylesheet.
