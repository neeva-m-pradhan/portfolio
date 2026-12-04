# Deployment

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Supabase pooler connection string (port 6543), used by the runtime Prisma client (`lib/prisma.ts`) |
| `DIRECT_URL` | Yes | Supabase direct connection string (port 5432), used by the Prisma CLI (`prisma.config.ts`) |
| `SESSION_SECRET` | Yes | 32+ character random string for cookie encryption |
| `ADMIN_EMAIL` | Yes | Admin login email — read by `prisma/seed.ts` to create/update the `AdminUser` row |
| `ADMIN_PASSWORD` | Yes | Admin login password — hashed by `prisma/seed.ts` on seed |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret |
| `SMTP_USER` | Yes (prod) | Gmail address that sends contact-form mail (`lib/mail.ts`) |
| `SMTP_PASS` | Yes (prod) | Gmail **App Password** for `SMTP_USER` (needs 2-step verification) |
| `CONTACT_TO_EMAIL` | No | Comma-separated recipients for contact-form mail; defaults to `SMTP_USER` |
| `NEXT_PUBLIC_SITE_URL` | Yes | Full site URL (e.g. `https://neevampradhan.com`) |
| `CRON_SECRET` | Yes (prod) | Random string; Vercel sends it as a Bearer token to `/api/cron/keepalive` |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics measurement ID |

Generate a secure session secret:

```bash
openssl rand -base64 32
```

Re-running `npm run db:seed` after changing `ADMIN_PASSWORD` in `.env`
updates the existing admin's password hash in place (no need to touch the
database directly).

## First-time setup

```bash
git clone <repo-url>
cd neeva-portfolio
npm install
cp .env.example .env      # fill in the values above
npm run db:push           # creates tables in your Supabase database
npm run db:seed           # creates the admin user + sample posts
npm run dev                # http://localhost:3000
```

Admin panel: `http://localhost:3000/admin` — log in with `ADMIN_EMAIL` /
`ADMIN_PASSWORD` from `.env`.

## Vercel

1. Push repo to GitHub.
2. Import project at [vercel.com/new](https://vercel.com/new).
3. Add all environment variables from `.env.example` in the Vercel dashboard.
4. Deploy — Vercel runs `npm run build`, which runs `prisma generate` first.

The Supabase connection pooler URL (`?pgbouncer=true`) is required for
`DATABASE_URL` in serverless environments. Use the direct (non-pooled) URL
only for `DIRECT_URL`.

## Deploying (GitHub Actions)

Deploys run from `.github/workflows/deploy.yml` on every push to `main`, using a
Vercel token, because the Hobby plan blocks Git-integration deploys from anyone
who isn't the project owner. Add these in GitHub → Settings → Secrets and
variables → Actions (never in Vercel env vars, never in `.env`):

| Secret | Where to get it |
|--------|-----------------|
| `VERCEL_TOKEN` | Vercel → Account Settings → Tokens (create it in the account that owns the project) |
| `VERCEL_ORG_ID` | `.vercel/project.json` after `npx vercel link` (`orgId`), or the team/account ID in Vercel settings |
| `VERCEL_PROJECT_ID` | same file (`projectId`), or Project → Settings → General |
| `SESSION_SECRET` | same value as in Vercel (the build imports `lib/session.ts`) |
| `DATABASE_URL` | same value as in Vercel (pages query the DB while building) |

`vercel pull` cannot download variables marked "Sensitive", so the last two are
duplicated here for the build step. Every runtime variable (DB, session,
Cloudinary, `CRON_SECRET`, admin) must still be set in the Vercel project, since
the deployed functions read them from there. If you change `SESSION_SECRET` or
`DATABASE_URL`, update both places.

## Supabase keep-alive

Free Supabase projects pause after 7 days without activity. `vercel.json`
schedules a cron (every 3 days, 06:00 UTC) that calls `/api/cron/keepalive`,
which runs `SELECT 1` through Prisma. Set `CRON_SECRET` in Vercel — the route
returns 401 without it. Crons only run on production deployments.

## Production Checklist

- [ ] `CRON_SECRET` set in Vercel (keep-alive cron)
- [ ] Strong `SESSION_SECRET` (32+ chars, never committed)
- [ ] Supabase project created, connection strings in `.env` / Vercel
- [ ] Cloudinary account set up, credentials in `.env` / Vercel
- [ ] `npm run db:push && npm run db:seed` run against the production database
- [ ] `ADMIN_PASSWORD` set to a strong, unique value before seeding production
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production domain
- [ ] `SMTP_USER` / `SMTP_PASS` / `CONTACT_TO_EMAIL` set in Vercel (contact form sends via Gmail SMTP; swap `lib/mail.ts` for Resend once the domain moves)
