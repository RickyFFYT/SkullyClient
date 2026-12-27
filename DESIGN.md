# Malice design notes

The site copies the **Ink Lab** study (`look=ink`) from the local Minotauris design studies:

- Source on the Mac: `/Users/draco/Documents/Codex/2026-12-26/mnt-archil-buffy-work-vbase-ref/outputs/studies/` (`index.html`, `style.css`, `ink.css`, `ink.js`, `main.js`, `art/`).

## Look

- Pink paper background `#ff688c`, cream `#f5eddd`, ink `#100e10`. Fixed paper grain overlay.
- Display type: Impact, tight tracking. Brand wordmark and demo labels: Geist (local woff2 in `src/app/fonts/`). Body copy: bold Courier New.
- Hero: halftone eye band with the cream "Vector Path" box. The box holds the Malice 8-point star polygon with 16 node handles; pointer movement nudges one point and the cursor cutout. A cream rotated sticker sits on the eye.
- Features: cream section with a torn top edge (`clip-path`). Numbered articles (`01`…`06`), each with a rotated pink sticker, Impact title, short line and a retro window frame. ESP and Lobby Skins show real screenshots; Aim, Streamer Mode, Speed and Dark Overlay use small in-window demos.
- Screenshots: black section, pink Impact heading, concentric pink ellipse print behind a window with the 6 in-game captures.
- Pricing: pink section with the cream serrated stamp holding the Malice star, then three dark window price cards (1 Day $3, 1 Week $10, 1 Month $25). Every buy button links to the Discord invite.
- FAQ: cream torn section with Impact questions and dashed dividers.
- Footer: big Geist "Malice" wordmark with the star mask, links and a disclaimer line.
- Mobile (≤720px): nav folds into a "Menu +" white card, feature windows drop below the text, pricing cards stack, gallery becomes one column.

## Rules

- Marketing name is always Malice. Do not add Minotauris text or assets. The eye photo and Geist font come from the study; the logo is the Malice star in `brand/malice/`.
- Keep the star geometry in `src/components/icons.tsx` (`STAR_POINTS`) and `public/brand/malice-mark-solid.svg`.
- Feature copy must match the current panel: ESP (boxes, names, bones, snaplines, radar), Aim (native assist to the head, Aim Delay slider), Lobby Skins (any outfit and weapon skin, per-skin reset), Streamer Mode (overlay stays on screen, out of recordings), Speed (movement only), Dark Overlay (INSERT to open). Do not add removed features or "undetected" promises.
- Technical identifiers stay for now: repo `SkullyClient`, base path `/SkullyClient`, branch `skully-site`, `SKLY-` key prefix, Convex project `skully`.

## Files

- `src/app/globals.css`: all Ink Lab styles (scoped under `.ink`).
- `src/components/ink-star.tsx`: interactive star path box.
- `src/components/site-header.tsx`, `src/components/site-footer.tsx`: shared header/footer for home and Terms.
- `src/components/landing-page.tsx`: home sections.
- `src/app/terms/page.tsx`: Terms of Use in the same look.
- `src/lib/site-data.ts`: features, shots, tiers, FAQ, links.
- `brand/malice/`: logo set, contact sheet, full-page screenshots (`site-full.jpg`, `site-full-mobile.jpg`).
