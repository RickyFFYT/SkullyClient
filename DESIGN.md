# Malice Website Design Direction

Scope: Next.js App Router + Tailwind CSS v4 single-page customer site for Malice, a Free Fire PC
panel for BlueStacks N32 and MSI App Player 1. Static page, no backend UI. Separate from the root `DESIGN.md`
(the C++ overlay panel).

Mode: dark premium game-cheat landing page for players who already know what ESP and aim assist mean.

Design Read: obsidian and vermilion poster direction from concept-1-vermilion, with the HUD brackets, mono
readouts and grid lines of concept-2-toxic and the clean card spacing of concept-3-ice.

## One-line reasons

- Near-black canvas (`#07080a`): matches the in-match overlay and lets the crimson and the star mark carry
  the page.
- Vermilion accent (`#e11d2e`, bright text `#ff4a58`): direct match to the concept-1-vermilion mockup and the
  existing brand. Used on CTAs, HUD corners, checks, kickers and the 1 Month card.
- Warm ivory text (`#f4f1ea`): crisp on obsidian without pure-white glare.
- Syne display: heavy uppercase headlines with tight tracking, close to the poster weight of the mockup.
- Plus Jakarta Sans body: short readable feature lines, pricing details and FAQ answers.
- IBM Plex Mono: kickers, HUD chips, captions, tags and key format.
- Hero: split layout with a two-line headline on the left and the Malice 8-point star mark on the right, inside
  a HUD viewport with corner brackets, rotating orbit rings, scan line, chips, a ghost wordmark and two floating
  glass readouts. Motion: slow star spin and float, orbiting rings, scan line, staggered copy rise, marquee band
  under the hero, scroll reveals, hover lifts and a scroll progress line. On phones it stacks copy first, star
  second.
- Features: bento grid. ESP and Lobby Skins carry real screenshot crops on the right, Aim is a compact card,
  Streamer Mode and Speed are compact cards, and Dark Overlay is a full-width strip with an INSERT keycap. No
  card has an empty art area.
- Screenshots: six real in-game captures in an asymmetric 12-column gallery with mono caption bars.
- Pricing: three cards. 1 Month is the only highlighted card. No fake label. Three plans only: 1 Day, 1 Week, 1 Month.
- How to buy: one crimson-edged Discord band with a license key card. No numbered steps, no step copy.
- FAQ: native `details` accordions, one-line answers.
- Footer: brand, Explore links, Malice links (Terms of Use, Discord, back to top), copyright line.
- Terms page (`/terms`): unchanged legal copy, same header and footer.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#07080a` | Page canvas |
| `--bg-2` | `#0a0c10` | Band wells and caption bars |
| `--surface` | `#0e1116` | Feature, pricing and screenshot cards |
| `--surface-2` | `#151922` | Hover fill |
| `--line` | `rgba(244, 241, 234, 0.09)` | Hairline borders |
| `--line-strong` | `rgba(244, 241, 234, 0.2)` | Control borders |
| `--text` | `#f4f1ea` | Primary text |
| `--muted` | `#a4a8a2` | Supporting copy |
| `--dim` | `#7e827e` | Mono notes and tags |
| `--accent` | `#e11d2e` | Primary buttons, HUD corners, checks |
| `--accent-hover` | `#c41627` | Deep end of button gradient |
| `--accent-bright` | `#ff4a58` | Accent text, kickers, dots |

## Typography

- Display: Syne, 700 and 800, uppercase section titles with tracking -0.035em to -0.045em.
- Body and UI: Plus Jakarta Sans, 400 to 700.
- Data: IBM Plex Mono, 400 and 500, for kickers, chips, captions, tags and the key format.

## Layout

- Content max width 78rem, fluid side padding `clamp(1.25rem, 4vw, 2.5rem)`.
- Breakpoints: single column on phones, two columns on tablets, 12-column bento at `lg`, hero splits at `lg`.
- Tap targets are at least 44px tall. The mobile menu button reads "Menu" or "Close", closes on Escape, closes
  when a link is chosen, and the header gains a dark blurred backing on scroll or when open.

## Sections

1. Header: mark, wordmark, Features, Screenshots, Pricing, How to buy, FAQ, Join Discord, mobile menu.
2. Hero: kicker, "See first. Hit first.", one-line sub, two CTAs, setup meta, star HUD viewport.
3. Features: ESP, Aim, Lobby Skins, Streamer Mode, Speed, Dark Overlay. One short line each.
4. Screenshots: six real captures (ESP skeleton, lobby skin, aim range, boxes, spectate skeleton, range tracking).
5. Pricing: 1 Day $3, 1 Week $10, 1 Month $25. Buy buttons open the Discord invite. Every buy button has
   "By buying a key you accept the Terms of Use." under it.
6. How to buy: Discord band with key card.
7. FAQ: eight short answers in native `details` accordions.
8. Footer: mark, tagline, Discord button, Explore links, Terms of Use link, copyright.
9. Terms page (`/terms`): unchanged.

## Assets

- Brand source set: `brand/malice/` (hero with nodes, solid, mono light, mono dark, site SVG, favicon 256,
  panel SVG and 128 PNG, contact sheet).
- Site copies: `public/brand/malice-mark.svg` (hero stage), `public/brand/malice-mark-solid.svg` (header and
  footer), `public/brand/malice-app-icon.png`, `public/brand/malice-og.png`, `public/favicon.png`.
- Mark rules: exact 8-point vector star polygon, sharp geometric, no glow, no gradients, no extra effects.
- Real captures: `public/images/esp-skeleton.jpg`, `esp-boxes.jpg`, `esp-closeup.jpg`,
  `esp-skeleton-spectate.jpg`, `aim-assist.jpg`, `lobby-skin.jpg`.

## Copy rules

- Product name is always Malice.
- Short, direct, positive lines: what the features do, nothing else. No numbered steps, no counters, no long
  explainer paragraphs, no downside copy on the landing page.
- No em dashes, no alternate brand names, no extra plans, no weapon or bypass claims, no anti-cheat status claims.
- Feature copy must match the panel: ESP (boxes, names, bones, snaplines, radar), Aim (native aim assist pulled to
  the head, Aim Delay slider, one aim mode), Lobby Skins (any outfit and weapon skin, per-skin reset), Dark
  Overlay (INSERT to open), Streamer Mode (overlay stays on screen and out of recordings), Speed (movement
  only). Do not list removed features: Mouse aim, FOV or smoothing, Guest Reset, Hide Emulator.
- Legal language lives only on `/terms`.
- GitHub Pages build uses `NEXT_PUBLIC_BASE_PATH=/SkullyClient`; root-relative links and images go through
  `withBase()` from `src/lib/paths.ts`.
