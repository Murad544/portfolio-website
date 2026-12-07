# MURAD-OS 98 — Personal Portfolio (`murad-dev.com`)

Interactive Neo-Win98 / Minimalist Retro OS personal portfolio built with **Next.js 16.5 (App Router)**, React 19, TypeScript, Tailwind CSS v4, Zustand, Web Audio API, and deployed on **Cloudflare Workers + Cloudflare KV** via `@opennextjs/cloudflare`.

## Architecture

- **Unified Full-Stack Next.js App Router (`src/app/`)**:
  - `/` ([page.tsx](src/app/page.tsx)): Server-rendered public Neo-Win98 Desktop OS (no admin entry points exposed on the desktop).
  - `/admin` ([admin/page.tsx](src/app/admin/page.tsx)): Private, `noindex`-tagged Admin Control Panel (`REGEDIT_ADMIN.EXE`) protected by Web Crypto HMAC-signed `HttpOnly` sessions.
  - `src/app/api/**`: Edge/Workers-compatible Route Handlers (`/api/portfolio`, `/api/portfolio/reset`, `/api/auth/*`, `/api/messages`, `/api/health`) backed by **Cloudflare KV** (`PORTFOLIO_KV`) and PBKDF2-SHA256 password hashing.
- **Feature Modules (`src/modules/`)**:
  - `window-manager`: Draggable & resizable windows, z-index focus, minimize/maximize/restore.
  - `portfolio`: `MURAD.EXE` (System & Resume) + `C:\Projects` Explorer featuring **brick-world** (`brick.murad-dev.com`), **scentology.az**, **ABB Bank (`abb-bank.az`)**, **Kalee**, **Otomall**, **Nool Customer**, and **Nool Driver**.
  - `terminal`: Interactive MS-DOS prompt (`COMMAND.COM`) with virtual FS, history, tab autocomplete, `ping`, and synth control.
  - `synth`: Pure Web Audio API procedural lo-fi beat & synth deck (`LOFI_SYNTH.EXE`) with `<canvas>` spectrum visualizer.
  - `contact`: `OUTLOOK98.EXE` visitor mailer saving directly to the Admin Inbox in KV.
  - `admin`: Full CMS editor for Profile, Projects, Experience, Education, Skills, Languages, OS Theme, Visitor Inbox, JSON export/import, and password management.

## Local Development

```bash
cp .env.example .dev.vars
pnpm install
pnpm run dev
```

- Public Desktop: `http://localhost:3000`
- Private Admin Panel: `http://localhost:3000/admin` (default dev password is `murad98` — change `ADMIN_PASSWORD` and `AUTH_SECRET` before deploying!).
- Local Cloudflare Workers Preview: `pnpm run preview`

## Deploying to Cloudflare Workers (`murad-dev.com` & `brick.murad-dev.com`)

1. **Authenticate Wrangler** (if not already logged in):
   ```bash
   pnpm exec wrangler login
   ```
2. **Create the KV Namespace** for portfolio edits, admin password hash, and visitor messages:
   ```bash
   pnpm exec wrangler kv namespace create PORTFOLIO_KV
   ```
   Copy the returned `id` into `wrangler.jsonc` under `kv_namespaces[0].id`.
3. **Set Production Secrets** (never commit these):
   ```bash
   pnpm exec wrangler secret put ADMIN_PASSWORD
   pnpm exec wrangler secret put AUTH_SECRET
   ```
4. **Build & Deploy**:
   ```bash
   pnpm run deploy
   ```
5. **Attach Your Domains in Cloudflare Dashboard**:
   - **Main Portfolio (`murad-dev.com`)**: Cloudflare Dashboard → **Workers & Pages** → `murad-os-portfolio` → **Settings → Domains & Routes → Add → Custom Domain** → `murad-dev.com` (and optionally `www.murad-dev.com`).
   - **brick-world (`brick.murad-dev.com`)**: Select your `brick-earth` Worker → **Settings → Domains & Routes → Add → Custom Domain** → `brick.murad-dev.com`.
