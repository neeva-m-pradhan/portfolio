# Architecture

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, React 19, Turbopack) |
| Database | Supabase PostgreSQL via Prisma ORM v7 (driver adapter: `@prisma/adapter-pg`) |
| Image Storage | Cloudinary (free tier) |
| Auth | Iron-session (HTTP-only cookie), single-tier `AdminUser` table — no roles |
| Styling | Tailwind CSS v4, Framer Motion |
| Editor | Tiptap-based HTML editor |
| Route protection | `proxy.ts` (Next.js 16 replaces `middleware.ts` with `proxy.ts`) |
| Deployment | Vercel |

## Auth model

There is no role hierarchy — `AdminUser` (`prisma/schema.prisma`) has no
`role` field. Anyone with a row in that table can access everything under
`/admin`. "Adding a super admin" is not a thing this schema supports; if you
need tiered permissions later, add a `role` enum to `AdminUser` and check it
in `lib/auth.ts#requireAdmin` and `proxy.ts`.

- `proxy.ts` — validates the `neeva-admin-session` cookie (via
  `unsealData` from `iron-session`) before allowing `/admin/*` through.
- `app/api/auth/login/route.ts` — checks email/password against
  `AdminUser.passwordHash` (bcrypt), then calls `session.save()`.
- `lib/auth.ts#requireAdmin` — used by API routes that mutate data.
- The admin row itself is created by `npm run db:seed`, using
  `ADMIN_EMAIL`/`ADMIN_PASSWORD` from `.env` (see
  [DEPLOYMENT.md](./DEPLOYMENT.md)). Re-running the seed updates the
  password hash for that email in place.

## Prisma v7 driver adapter

Prisma v7 no longer reads `url`/`directUrl` from `schema.prisma`. Connection
config now lives in two places:

- `prisma.config.ts` — used by the Prisma **CLI** (`generate`, `db push`,
  `studio`). Points at `DIRECT_URL` (non-pooled connection).
- `lib/prisma.ts` — the **runtime** app client. Constructs a
  `PrismaPg` adapter from `DATABASE_URL` (pooled, via PgBouncer) and passes
  it to `new PrismaClient({ adapter })`.
- `prisma/seed.ts` — a standalone `tsx` script, so it imports `dotenv/config`
  itself and builds its own adapter the same way `lib/prisma.ts` does.

There is no `prisma/migrations` directory — this project has always used
`prisma db push` (schema-sync, no migration history), not
`prisma migrate dev/deploy`. Keep using `npm run db:push` unless you
deliberately adopt the migration workflow project-wide.

## Project Structure

```
neeva-portfolio/
├── app/
│   ├── page.tsx                       # Homepage
│   ├── about/page.tsx                 # About
│   ├── portfolio/page.tsx             # Portfolio grid
│   ├── writings/
│   │   ├── page.tsx                   # Blog listing
│   │   └── [slug]/page.tsx            # Single post
│   ├── contact/page.tsx               # Contact form
│   ├── daya-foundation/page.tsx       # Organization page
│   ├── aol-corporate-nepal/page.tsx   # Organization page
│   ├── rotary-midtown/page.tsx        # Organization page
│   ├── admin/
│   │   ├── page.tsx                   # Dashboard
│   │   ├── login/page.tsx             # Login
│   │   └── posts/
│   │       ├── new/page.tsx           # Create post
│   │       └── [id]/page.tsx          # Edit post
│   └── api/
│       ├── posts/route.ts             # GET all, POST new
│       ├── posts/[id]/route.ts        # GET, PATCH, DELETE
│       ├── upload/route.ts            # POST image to Cloudinary
│       ├── auth/login/route.ts        # POST login
│       ├── auth/logout/route.ts       # POST logout
│       ├── newsletter/route.ts        # POST subscribe
│       └── contact/route.ts           # POST contact form
├── components/
│   ├── layout/Navbar.tsx
│   ├── layout/Footer.tsx
│   ├── ui/GoldButton.tsx
│   ├── ui/PostCard.tsx
│   ├── ui/NewsletterForm.tsx
│   ├── ui/SectionReveal.tsx
│   └── admin/PostForm.tsx
├── lib/
│   ├── auth.ts                        # Session helpers / requireAdmin
│   ├── cloudinary.ts                  # Cloudinary client
│   ├── data.ts                        # Static portfolio content
│   ├── prisma.ts                      # Prisma client (pg adapter)
│   ├── session.ts                     # Iron-session config
│   └── utils.ts                       # Slugify, dates, colours
├── proxy.ts                            # Admin route protection (replaces middleware.ts)
├── prisma/
│   ├── schema.prisma                  # DB models
│   ├── seed.ts                        # Admin user + sample posts
│   └── (no migrations/ — uses db push)
├── prisma.config.ts                   # Prisma CLI datasource config
├── styles/globals.css
└── types/index.ts
```

## Database Schema

| Model | Purpose | Key Fields |
|-------|---------|-----------|
| `Post` | Blog content | title, slug, excerpt, content, coverImage, category, status, featured, tags, publishedAt |
| `Newsletter` | Subscriber list | email, name, active |
| `AdminUser` | Login accounts (no roles) | email, passwordHash |

**Categories:** defined in `lib/categories.ts` (WRITING · MINDFULNESS · CULTURE · LEADERSHIP · PHILANTHROPY · PERSONAL). `Post.category` is a plain string column, not an enum. Adding/reordering = edit the constant only; renaming/removing also needs the SQL in `prisma/sql/categories-maintenance.sql`. `prisma/sql/001-category-enum-to-text.sql` is the one-time enum→text migration.
**Statuses:** DRAFT · PUBLISHED · ARCHIVED

## Scripts

```bash
npm run dev          # Development server (Turbopack)
npm run build        # Production build (runs prisma generate first)
npm run start        # Start production server
npm run lint         # ESLint

npm run db:push      # Sync Prisma schema to database (no migration files)
npm run db:studio    # Open Prisma Studio (visual DB browser)
npm run db:seed      # Create/update admin user (from .env) + sample posts
```

See also: [API.md](./API.md), [DEPLOYMENT.md](./DEPLOYMENT.md),
[PORTFOLIO.md](./PORTFOLIO.md).
