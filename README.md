# Neeva M. Pradhan — Portfolio

Full-stack portfolio site with a blog CMS, built with **Next.js 16**, **Supabase (PostgreSQL)**, **Prisma**, **Cloudinary**, and **Tailwind CSS**.

## Quick Start

```bash
git clone <repo-url>
cd neeva-portfolio
npm install
cp .env.example .env      # see docs/DEPLOYMENT.md for what each var does
npm run db:push           # creates tables in your Supabase database
npm run db:seed           # creates admin user (from .env) + sample posts
npm run dev                # → http://localhost:3000
```

Admin panel: `http://localhost:3000/admin` — log in with `ADMIN_EMAIL` /
`ADMIN_PASSWORD` from `.env`.

## Documentation

| Doc | Contents |
|-----|----------|
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Stack, auth model, Prisma v7 driver adapter, project structure, DB schema |
| [docs/API.md](./docs/API.md) | REST API reference |
| [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md) | Environment variables, Vercel deployment, production checklist |
| [docs/PORTFOLIO.md](./docs/PORTFOLIO.md) | The real-world content behind the site (bio, organizations, design tokens) |

## Scripts

```bash
npm run dev          # Development server (Turbopack)
npm run build        # Production build (runs prisma generate first)
npm run start        # Start production server
npm run lint         # ESLint

npm run db:push      # Sync Prisma schema to database (no migration files)
npm run db:studio    # Open Prisma Studio (visual DB browser)
npm run db:seed      # Create/update admin user + sample posts
```
