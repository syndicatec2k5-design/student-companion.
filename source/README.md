# Student Companion — Cloudflare Workers edition

A free online companion for South African public-university students. This edition is configured for **Cloudflare Workers**, not the Cloudflare Pages drag-and-drop static uploader.

## Features retained
- Campus maps with OpenStreetMap
- Study hub and student resource links
- Daily news
- Explore nearby places
- CampusAI demonstration assistant
- University selection and dashboard
- Terms of Use and Privacy Policy
- No registration requirement in the supplied app

## Deploy on Windows

### 1. Install prerequisites
- Install Node.js 24 LTS/current from https://nodejs.org/
- Install Git if you plan to use GitHub.
- Install pnpm by opening Command Prompt and running:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

### 2. Extract and install
1. Extract this ZIP into a normal folder, for example `C:\StudentCompanion`.
2. Open that folder in File Explorer.
3. Click the address bar, type `cmd`, and press Enter.
4. Run:

```bash
pnpm install
```

### 3. Build and preview

```bash
pnpm run build
pnpm run preview
```

### 4. Connect Cloudflare and deploy

```bash
pnpm exec wrangler login
pnpm run deploy
```

Approve the Cloudflare login in your browser. Wrangler builds the app and deploys the Worker. The command prints the public `workers.dev` URL.

## Important
- **Do not upload this source ZIP through the Cloudflare Pages drag-and-drop uploader.** This is a full-stack TanStack Start app and must be built/deployed with Wrangler.
- Do not delete `wrangler.jsonc` or the Cloudflare Vite plugin.
- The app's CampusAI page is a demonstration assistant, not connected to a live AI model.
- News, maps and nearby-place data rely on external providers and their availability/rate limits.
- The supplied homepage Google AdSense script is retained as it was in the original project. Ad approval and ad serving are controlled by Google; this package does not guarantee approval or earnings.
- No deployment has been performed on your Cloudflare account. You must run the commands above while logged into your own account.

## Official Cloudflare setup reference
https://developers.cloudflare.com/workers/framework-guides/web-apps/tanstack-start/
