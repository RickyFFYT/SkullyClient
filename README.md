# Malice Website and License Backend

Static Next.js (App Router) + Tailwind CSS v4 landing page for Malice, plus the Convex license key backend the panel validates against.

Design direction lives in `DESIGN.md`. Marketing name is always Malice. Brand assets live in `brand/malice/`.

## Landing page

```bash
cd website
npm install
npm run dev      # local preview
npm run build    # static production build
```

The page is fully static. No environment variable is needed to build or host it. Prices: 1 Day $3, 1 Week $10, 1 Month $25.

## Brand assets

`brand/malice/` holds the Malice mark set built from the 8-point vector star polygon:

- `malice-hero.svg`: hero mark with node handles.
- `malice-solid.svg`: solid mark without nodes for small sizes.
- `malice-mono-light.svg`, `malice-mono-dark.svg`: one-color marks for dark and light backgrounds.
- `malice-mark.svg`: site SVG (with node handles, light ink).
- `malice-favicon-256.png`: 256x256 favicon.
- `malice-panel.svg`, `malice-panel-128.png`: in-panel mark for the cheat panel.
- `contact-sheet.png`: contact sheet of all versions.

Site copies live in `public/brand/` and `public/favicon.png`. Buy buttons point to the Malice Discord invite. `/terms` serves the Terms of Use page, linked in the footer and under the buy buttons.

## Convex license backend

Project `skully`, production deployment `brave-hippopotamus-363`:

- Cloud URL: `https://brave-hippopotamus-363.convex.cloud`
- HTTP site: `https://brave-hippopotamus-363.convex.site`
- Dashboard: `https://dashboard.convex.dev/t/rickyffytb/skully/brave-hippopotamus-363`

Files:

- `convex/schema.ts`: only the `licenseKeys` table (key, tier, createdAt, expiresAt, boundHwid, revoked, usedAt, lastValidatedAt, note) with `by_key` and `by_createdAt` indexes.
- `convex/license.ts`: `validateKey(key, hwid)`, `createKey`, `revokeKey`, `listKeys`, `normalizeKey`, `formatRemaining`. Every admin function checks `process.env.LICENSE_ADMIN_SECRET`.
- `convex/http.ts`: HTTP routes.
- `scripts/skully-keys.mjs`: local admin helper.

Tiers and durations: `day` 1 day, `week` 7 days, `month` 30 days. There is no lifetime tier. Keys use the format `SKLY-XXXXX-XXXXX-XXXXX` and are generated with `crypto.getRandomValues`. The `SKLY-` prefix is unchanged by the Malice rename.

### HTTP routes

| Route | Auth | Purpose |
| --- | --- | --- |
| `GET /health` | none | liveness check, returns `{ ok: true }` |
| `POST /validate` | none | body `{ key, hwid }`; returns `{ ok, valid, code, message, remainingMs, ... }` |
| `POST /admin/create` | `x-admin-secret` | body `{ tier, count?, boundHwid?, note? }` |
| `POST /admin/revoke` | `x-admin-secret` | body `{ key }` |
| `POST /admin/list` or `GET /admin/list` | `x-admin-secret` | list keys, optional `limit` |

The validate response covers: bad format, unknown key, revoked key, expired key, first-use HWID binding (stores the hashed HWID), and HWID mismatch on a bound key.

### Admin secret

`LICENSE_ADMIN_SECRET` is set on the Convex deployment and stored locally in `website/.env.admin` (gitignored, excluded from uploads). Never put it in client code or commits.

Rotate or set it again with:

```bash
cd website
node scripts/skully-keys.mjs setup-secret          # writes .env.admin, prints the secret
grep '^LICENSE_ADMIN_SECRET=' .env.admin | cut -d= -f2- | npx convex env set LICENSE_ADMIN_SECRET
```

### Create and manage keys

The helper reads `CONVEX_SITE_URL` and `LICENSE_ADMIN_SECRET` from the environment or `website/.env.admin`.

```bash
node scripts/skully-keys.mjs create day 1           # one 1-day key
node scripts/skully-keys.mjs create week 5          # five 1-week keys
node scripts/skully-keys.mjs create month 1         # one 30-day key
node scripts/skully-keys.mjs create-test            # one 1-day test key
node scripts/skully-keys.mjs list
node scripts/skully-keys.mjs revoke SKLY-XXXXX-XXXXX-XXXXX
node scripts/skully-keys.mjs validate SKLY-XXXXX-XXXXX-XXXXX
```

Or call the HTTP endpoints directly:

```bash
curl -X POST https://brave-hippopotamus-363.convex.site/admin/create \
  -H "content-type: application/json" \
  -H "x-admin-secret: $LICENSE_ADMIN_SECRET" \
  -d '{"tier":"day","count":1}'

curl -X POST https://brave-hippopotamus-363.convex.site/validate \
  -H "content-type: application/json" \
  -d '{"key":"SKLY-XXXXX-XXXXX-XXXXX","hwid":"some-hwid"}'
```

### Redeploy Convex

```bash
cd website
npx convex deploy --typecheck enable
```

`website/.env.local` selects the production deployment (`CONVEX_DEPLOYMENT=prod:brave-hippopotamus-363`).

## Deploy the landing page to Vercel

1. Import the repository in Vercel and set Root Directory to `website`.
2. Build command `npm run build`. `next.config.ts` sets `output: "export"`, so the build writes plain static files to `out/` and ships no server functions.
3. No environment variables are required for the landing page.
4. `.vercelignore` keeps `.env.*`, `.next`, `node_modules`, and `scripts` out of uploads.

Or from the CLI when logged in:

```bash
cd website
npx vercel deploy --prod
```

## GitHub Pages

This repository deploys the static export to GitHub Pages from `.github/workflows/deploy-pages.yml` on every push to `skully-site`.

- Live URL: `https://rickyffyt.github.io/SkullyClient/`
- Build settings come from the workflow: `NEXT_PUBLIC_BASE_PATH=/SkullyClient` and `NEXT_PUBLIC_SITE_URL=https://rickyffyt.github.io/SkullyClient`.
- Root-relative links and images use `withBase()` from `src/lib/paths.ts` so they work under the `/SkullyClient` subpath.

## Panel connection

The panel calls `POST https://brave-hippopotamus-363.convex.site/validate` from `gui/src/license.cpp`. Change the URL in `LicenseInit(...)` in `gui/src/main_overlay.cpp` if the deployment changes.
