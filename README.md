# Covenant of Ashes — Official Website

Official landing site for **Covenant of Ashes**, a stylized dark-fantasy, WoW-style MMORPG in development on Unreal Engine 5.8.

## Stack

- **Vite 6** static build (`src/` → `dist/`)
- Self-hosted **Cinzel**, **Cinzel Decorative**, and **Plus Jakarta Sans** (`@fontsource`)
- Optimized WebP game screenshots and brand assets (`src/assets/images/`)
- Vanilla ES modules (`src/main.js`, `src/data.js`, `src/embers.js`) — no runtime framework bloat, zero tracking/cookies

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

Output directory: `dist/`

## Cloudflare Pages (Free Plan) Settings

When connecting `Hydrada/covenant-of-ashes-site` to Cloudflare Pages:

- **Framework preset:** Vite (or None)
- **Root directory:** `/`
- **Build command:** `npm run build`
- **Build output directory:** `dist`
- **Node version:** `20` or newer (e.g. `NODE_VERSION=22`)

No paid add-ons or custom domains are required; the free `*.pages.dev` deployment serves the compiled `dist/` bundle directly.
