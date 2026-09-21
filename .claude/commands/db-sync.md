---
description: Push the Prisma schema to the database, after confirming which environment it targets
---

This project has no `prisma/migrations/` — schema changes go live via
`prisma db push` (`npm run db:push`), not `prisma migrate`.

Before running anything:

1. Read `DATABASE_URL` and `DIRECT_URL` from `.env` (host/project ref only —
   never print the password/secret portion) and tell me which
   Supabase project they point at.
2. Ask me to confirm this is the intended target (dev vs. production)
   before running `npm run db:push`.
3. Only after I confirm, run `npm run db:push`.
4. If I also want sample/admin data, ask before running `npm run db:seed`
   separately — it upserts the `AdminUser` row from `ADMIN_EMAIL`/
   `ADMIN_PASSWORD` in `.env` and re-hashes the password every time it runs.

Never run `prisma migrate dev/deploy` in this project unless I explicitly
ask to switch workflows — see `docs/ARCHITECTURE.md`.
