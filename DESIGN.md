# Skully Website Design Direction

Scope: `website/` Next.js App Router + Tailwind CSS v4 single-page customer site for Skully, a Free Fire PC
cheat for BlueStacks N32 and MSI App Player 1. Static page, no env vars, no backend UI. Separate from the
root `DESIGN.md` (the C++ overlay panel).

Mode: customer product page for players who already know what ESP and aimbot mean. Dial: ENERGY 3 /
RHYTHM 3 / MOTION 2.

Design Read: Reading this as a Free Fire PC cheat landing page for players, in an obsidian-and-crimson
arcade poster style, dial ENERGY 3 / RHYTHM 3 / MOTION 2.

## One-line reasons

- Dark base (#08090b): the product is an in-game overlay used in dark matches, so the page matches the
  environment the panel appears in.
- Crimson accent (#c9232f): taken from the Skully hooded-skull brand art and used on primary buys, section
  index numbers, links, and the one highlighted tier, so the eye goes to price and action.
- Warm ivory text (#f3efe6): higher contrast than pure white on obsidian and consistent with the brand mark.
- Syne display: wide, heavy letters give the hero poster weight that matches the bold Skully mark.
- Plus Jakarta Sans body: plain, readable counterweight to Syne in feature copy and FAQ answers.
- IBM Plex Mono: reserved for the key format, step numbers, and small spec labels, the places where the
  panel uses technical readouts.
- Asymmetric hero with real hooded-skull art plus a real ESP screenshot: shows the brand and the product in
  the first screen instead of a text-only hero.
- Varied section rhythm: feature rows alternate copy and real screenshots, the gallery mixes one wide shot
  with a second real capture, pricing is three real tiers, and How to buy flips to an ivory band
  so the order path reads as a different chapter.
- Real screenshots only: every image is a capture from this repo, cropped to remove desktop clutter and any
  non-Skully apps. No mockups, no stock art, no fake UI.
- The 1 Month card is the only highlighted tier: it is the longest run, so it gets the accent border and
  primary button. No fake "most popular" label, no "best value" claim, and no lifetime tier.
- Two glass moments at most: the header only gains a translucent blurred backing after scroll. Cards and
  sections stay solid.
- Motion at MOTION 2: one-time hero text rise on load, scroll reveals on section blocks, hover transitions,
  and an accordion icon rotation. No loops, no pulses, no parallax. Everything stops under
  `prefers-reduced-motion: reduce`; content is visible without JavaScript.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#08090b` | Page canvas |
| `--bg-2` | `#0b0d10` | Alternate band and dark wells |
| `--surface` | `#12151a` | Pricing cards and media frames |
| `--surface-2` | `#191d24` | Hover fill |
| `--line` | `rgba(243, 239, 230, 0.1)` | Hairline borders |
| `--line-strong` | `rgba(243, 239, 230, 0.24)` | Control borders |
| `--text` | `#f3efe6` | Primary text |
| `--muted` | `#a7aaa4` | Body copy |
| `--dim` | `#838783` | Small notes |
| `--accent` | `#c9232f` | Primary CTA, featured card border |
| `--accent-hover` | `#a81c26` | Primary CTA hover |
| `--accent-bright` | `#f0525e` | Accent text on dark (section index, links) |
| `--paper` | `#f1ece1` | How to buy band |
| `--paper-ink` | `#101114` | Text on paper band |
| `--paper-muted` | `#3d3f42` | Body copy on paper band |

## Typography

- Display: Syne, 600 to 800, tracking -0.03em to -0.05em.
- Body and UI: Plus Jakarta Sans, 400 to 700.
- Data: IBM Plex Mono, 400 and 500, for key format, step numbers, spec strip, captions.

## Layout

- Content max width 76rem, fluid side padding `clamp(1.25rem, 4vw, 2.5rem)`.
- Breakpoints follow content: single column on phones, three pricing cards side by side from `md` up,
  buy steps in two columns on small tablets, and feature splits plus the screenshot grid at large widths.
- Tap targets are at least 44px tall. The mobile menu button is labelled "Menu" or "Close", closes on
  Escape, and closes when a link is chosen.

## Sections

1. Header: mark, wordmark, section links, Discord CTA, mobile menu.
2. Hero: h1 Skully, value line, two CTAs, real hooded-skull art with an overlapping real ESP capture.
3. Spec strip: eight real features in a mono grid.
4. Features (01): Aimbot, ESP, Skin changer, Guest Reset, built-in toggles.
5. Screenshots (02): four real captures with captions.
6. Pricing (03): 1 Day $3, 1 Week $10, 1 Month $25. All Buy buttons open the Discord invite. Every buy
   button has the line "By buying a key you accept the Terms of Use" under it.
7. How to buy (04): ivory band with four steps.
8. Download and setup (05): spec table and six ordered steps with the SKLY key format.
9. FAQ (06): eight product-specific questions in native `details` accordions.
10. Footer: mark, section links, Terms of Use link, Discord, non-affiliation line.
11. Terms page (`/terms`): User agreement with the plain-language legal terms (as-is, use at your own
    risk, bans are the buyer's responsibility, no refunds for bans or broken features, one PC per key,
    age 18 or parent permission, changes and discontinuation, limitation of liability). Same header and
    footer as the landing page.

## Assets

- Brand: `public/brand/skully-mark-light.png`, `public/brand/skully-wordmark-light.png`,
  `public/brand/skully-app-icon.png`, `public/favicon.png`.
- Hero art: `public/images/hero-skully-winter.jpg` (already in repo).
- Real captures: `public/images/esp-skeleton.jpg`, `esp-boxes.jpg`, `esp-closeup.jpg`,
  `esp-skeleton-spectate.jpg`, `aim-assist.jpg`, `lobby-skin.jpg`, cropped or resized from `evidence/`
  captures in this repo.

## Copy rules

- Product name is always Skully.
- Short, direct, gamer-facing sentences. No corporate filler, no em dashes, no fake numbers, no fake
  reviews, no "undetected" claims, no weapon spawner, no bypass claims.
- Every claim maps to a real feature or real setup step in the repo.
