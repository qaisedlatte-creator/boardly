# boardly.

> The AI study buddy for CBSE students. Built for Class 8 to 12.

Pre-launch marketing site with waitlist capture. Collects email + WhatsApp + class, stores in PostgreSQL, exports to CSV.

---

## Tech Stack

- **Next.js 16** (App Router, TypeScript)
- **Tailwind CSS v4** (CSS-first config, adaptive light/dark)
- **Framer Motion** (entrance animations, hero card tilt)
- **React Hook Form + Zod** (form validation)
- **Prisma + PostgreSQL** (waitlist storage)
- **next-themes** (system-preference dark mode + toggle)
- **Resend** (configured but not yet sending)

---

## Quick Start

### 1. Install

```bash
pnpm install
```

### 2. Environment variables

```bash
cp .env.example .env.local
```

| Variable | Description |
|---|---|
| `DATABASE_URL` | PostgreSQL connection string |
| `RESEND_API_KEY` | From resend.com |
| `ADMIN_PASSWORD` | Password for the admin dashboard |

### 3. Set up the database

```bash
pnpm db:push
```

### 4. Run locally

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Admin Dashboard

```
http://localhost:3000/admin/waitlist?key=YOUR_ADMIN_PASSWORD
```

Export as CSV:

```
http://localhost:3000/api/admin/export?key=YOUR_ADMIN_PASSWORD
```

---

## Deploying to Vercel

1. Push to GitHub and import in Vercel
2. Add env vars: `DATABASE_URL`, `RESEND_API_KEY`, `ADMIN_PASSWORD`
3. Deploy — after first deploy run: `pnpm dlx prisma migrate deploy`

Use **Neon** or **Supabase** for the free PostgreSQL tier.

---

## Before Going Live

- [ ] Set a strong `ADMIN_PASSWORD`
- [ ] Set a real `DATABASE_URL`
- [ ] Wire up Resend confirmation emails in `src/app/api/waitlist/route.ts`
- [ ] Update footer legal page links
- [ ] Update `openGraph.url` in `src/app/layout.tsx`
- [ ] Add Plausible/PostHog (placeholder comment in `footer.tsx`)
- [ ] Add `og:image` for social sharing

---

*Built in Kochi, Kerala.*
