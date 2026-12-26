# Skully Website Design Direction

Scope: `website/` Next.js App Router + Tailwind CSS v4 single-page customer site for Skully, a Free Fire PC
panel for BlueStacks N32 and MSI App Player 1. Static page, no backend UI. Separate from the root `DESIGN.md`
(the C++ overlay panel).

Mode: dark premium game-cheat landing page for players who already know what ESP and aimbot mean.

Design Read: obsidian and vermilion poster direction from concept-1-vermilion, with the HUD brackets, mono
readouts and grid lines of concept-2-toxic and the clean card spacing of concept-3-ice.

## One-line reasons

- Near-black canvas (`#07080a`): matches the in-match overlay and lets the crimson and the chrome skull carry
  the page.
- Vermilion accent (`#e11d2e`, bright text `#ff4a58`): direct match to the concept-1-vermilion mockup and the
  existing Skully brand. Used on CTAs, HUD corners, checks, kickers and the 1 Month card.
- Warm ivory text (`#f4f1ea`): crisp on obsidian without pure-white glare.
- Syne display: heavy uppercase headlines with tight tracking, close to the poster weight of the mockup.
- Plus Jakarta Sans body: short readable feature lines, pricing details and FAQ answers.
- IBM Plex Mono: kickers, HUD chips, captions, tags and key format.
- Hero: split layout with a two-line headline on the left and a big generated obsidian skull with crimson rim
  light on the right, inside a HUD viewport with corner brackets, scan line, chips and two floating glass
  readouts. On phones it stacks copy first, skull second.
- Features: bento grid. ESP and Aimbot carry custom HUD line diagrams, three tools share equal cards, and Dark
  Overlay is a full-width strip with an INSERT keycap.
- Screenshots: six real in-game captures in an asymmetric 12-column gallery with mono caption bars.
- Pricing: three cards. 1 Month is the only highlighted card. No fake label. Three plans only: 1 Day, 1 Week, 1 Month.
- How to buy: one crimson-edged Discord band with a license key card. No numbered steps, no step copy.
- FAQ: native `details` accordions, one-line answers.
- Footer: brand, Explore links, Skully links (Terms of Use, Discord, back to top), copyright line.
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
2. Hero: kicker, "See first. Hit first.", one-line sub, two CTAs, setup meta, skull HUD viewport.
3. Features: ESP, Aimbot, Lobby Skins, Guest Reset, Hide Emulator, Dark Overlay. One short line each.
4. Screenshots: six real captures (ESP skeleton, lobby skin, aimbot, boxes, spectate skeleton, range tracking).
5. Pricing: 1 Day $3, 1 Week $10, 1 Month $25. Buy buttons open the Discord invite. Every buy button has
   "By buying a key you accept the Terms of Use." under it.
6. How to buy: Discord band with key card.
7. FAQ: eight short answers in native `details` accordions.
8. Footer: mark, tagline, Discord button, Explore links, Terms of Use link, copyright.
9. Terms page (`/terms`): unchanged.

## Assets

- Brand: `public/brand/skully-mark-light.png`, `public/brand/skully-app-icon.png`, `public/favicon.png`.
- Hero art: `public/images/hero-skull.jpg` (generated obsidian skull, crimson rim light, 1024x1024).
- Real captures: `public/images/esp-skeleton.jpg`, `esp-boxes.jpg`, `esp-closeup.jpg`,
  `esp-skeleton-spectate.jpg`, `aim-assist.jpg`, `lobby-skin.jpg`.

## Copy rules

- Product name is always Skully.
- Short, direct, positive lines: what the features do, nothing else. No numbered steps, no counters, no long
  explainer paragraphs, no downside copy on the landing page.
- No em dashes, no alternate brand names, no extra plans, no weapon or bypass claims, no anti-cheat status claims.
- Legal language lives only on `/terms`.
- GitHub Pages build uses `NEXT_PUBLIC_BASE_PATH=/SkullyClient`; root-relative links and images go through
  `withBase()` from `src/lib/paths.ts`.
