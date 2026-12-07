# MURAD-OS 98 — Personal Portfolio (`murad-dev.com`)

Interactive Neo-Win98 / Minimalist Retro OS personal portfolio built with **Next.js 16.5 (App Router)**, React 19, TypeScript, Tailwind CSS v4, Zustand, and Web Audio API.

## Architecture

- **Unified Full-Stack Next.js App Router (`src/app/`)**:
  - `/` ([page.tsx](src/app/page.tsx)): Server-rendered public Neo-Win98 Desktop OS (no admin entry points exposed on the desktop).
  - `/admin` ([admin/page.tsx](src/app/admin/page.tsx)): Private, `noindex`-tagged Admin Control Panel (`REGEDIT_ADMIN.EXE`) protected by HMAC-signed `HttpOnly` sessions.
  - `src/app/api/**`: Full-stack Route Handlers (`/api/portfolio`, `/api/portfolio/reset`, `/api/auth/*`, `/api/messages`, `/api/health`) backed by atomic JSON storage in `DATA_DIR`.
- **Feature Modules (`src/modules/`)**:
  - `window-manager`: Draggable & resizable windows, z-index focus, minimize/maximize/restore.
  - `portfolio`: `MURAD.EXE` (System & Resume) + `C:\Projects` Explorer featuring **brick-world** (`brick.murad-dev.com`), **scentology.az**, **ABB Bank (`abb-bank.az`)**, **Kalee**, **Otomall**, **Nool Customer**, and **Nool Driver**.
  - `terminal`: Interactive MS-DOS prompt (`COMMAND.COM`) with virtual FS, history, tab autocomplete, `ping`, and synth control.
  - `synth`: Pure Web Audio API procedural lo-fi beat & synth deck (`LOFI_SYNTH.EXE`) with `<canvas>` spectrum visualizer.
  - `contact`: `OUTLOOK98.EXE` visitor mailer saving directly to the Admin Inbox.
  - `admin`: Full CMS editor for Profile, Projects, Experience, Education, Skills, Languages, OS Theme, Visitor Inbox, JSON export/import, and password management.

## Local Development

```bash
cp .env.example .env
pnpm install
pnpm run dev
```

- Public Desktop: `http://localhost:3000`
- Private Admin Panel: `http://localhost:3000/admin` (default dev password in `.env.example` is `murad98` — set `ADMIN_PASSWORD` and `AUTH_SECRET` in production!)

## Railway + Cloudflare Deployment (`murad-dev.com` & `brick.murad-dev.com`)

### 1. Deploy Next.js App on Railway
1. Push this repository to GitHub and create a Railway service from the repo.
2. Add a **Railway Volume** mounted at `/data` so Admin Panel edits and visitor messages persist across deployments.
3. Set Railway Environment Variables:
   - `DATA_DIR=/data`
   - `ADMIN_PASSWORD=<your-strong-password>`
   - `AUTH_SECRET=<long-random-64-char-secret>`
4. Railway uses `railway.json` automatically (`pnpm install --frozen-lockfile && pnpm run build`, start `pnpm start`, healthcheck `/api/health`).
5. Under Railway **Settings → Networking → Custom Domain**, add `murad-dev.com` and copy the provided CNAME target.

### 2. Configure Cloudflare DNS
In Cloudflare DNS for `murad-dev.com`:
1. **Main Portfolio (`murad-dev.com`)**:
   - Add a `CNAME` record: Name `@`, Target `<your-railway-domain>.up.railway.app`, Proxy status **Proxied** (SSL mode: **Full (strict)**).
2. **brick-world Subdomain (`brick.murad-dev.com`)**:
   - In Cloudflare Dashboard → **Workers & Pages** → select your `brick-earth` Worker → **Settings → Domains & Routes → Add → Custom Domain** → enter `brick.murad-dev.com`.
