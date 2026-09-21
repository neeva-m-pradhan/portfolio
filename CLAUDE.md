@AGENTS.md

# Project context

Read [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) before touching auth,
Prisma, or routing — this project has several non-default setups that
contradict common Next.js/Prisma conventions:

- **No `middleware.ts`.** Admin route protection is `proxy.ts` (Next.js 16
  renamed the convention). Don't recreate `middleware.ts`.
- **No role-based auth.** `AdminUser` has no `role` field — it's a flat
  single-tier admin table. Don't invent a "super admin" concept without
  first adding a `role` column and updating `lib/auth.ts` + `proxy.ts`.
- **Prisma v7 driver adapter.** `schema.prisma` has no `url`/`directUrl`.
  CLI connection config is in `prisma.config.ts` (`DIRECT_URL`); the
  runtime client in `lib/prisma.ts` builds a `PrismaPg` adapter from
  `DATABASE_URL`. Any new standalone script using Prisma (like
  `prisma/seed.ts`) must build its own adapter the same way — don't call
  `new PrismaClient()` with no adapter.
- **No `prisma/migrations/`.** This project uses `prisma db push`
  (`npm run db:push`), not `prisma migrate dev/deploy`. Don't run
  `prisma migrate` commands unless explicitly asked to switch workflows.
- **Admin credentials come from `.env`.** `prisma/seed.ts` reads
  `ADMIN_EMAIL`/`ADMIN_PASSWORD` — never hardcode credentials in seed
  scripts or source.

Other docs: [docs/API.md](./docs/API.md) (endpoints),
[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) (env vars, Vercel),
[docs/PORTFOLIO.md](./docs/PORTFOLIO.md) (the real-world content/subject
matter behind the pages).

# Working conventions

- Don't run schema-affecting or seed commands (`db:push`, `db:seed`,
  `prisma migrate *`) against a database without confirming which
  `DATABASE_URL`/`DIRECT_URL` is active first — dev and production share
  the same command surface here.
- Keep commits small and scoped to one logical change (schema, docs,
  config, etc. each separately) unless told otherwise.
