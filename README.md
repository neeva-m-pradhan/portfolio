# Neeva M. Pradhan — Portfolio

Full-stack portfolio site with a blog CMS, built with **Next.js 16**, **Supabase (PostgreSQL)**, **Prisma**, **Cloudinary**, and **Tailwind CSS**.

## Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router, React 19) |
| Database | Supabase PostgreSQL via Prisma ORM |
| Image Storage | Cloudinary (free tier) |
| Auth | Iron-session (HTTP-only cookie) |
| Styling | Tailwind CSS, Framer Motion |
| Editor | Tiptap-based HTML editor |
| Deployment | Vercel |

---

## Quick Start

### 1. Clone & install

```bash
git clone <repo-url>
cd neeva-portfolio
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env
```

Edit `.env` — see [Environment Variables](#environment-variables) below for what each var does.

### 3. Set up Supabase

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **Settings → Database** and copy the connection strings
3. Add them to `.env` as `DATABASE_URL` (pooler, port 6543) and `DIRECT_URL` (direct, port 5432)

### 4. Set up Cloudinary

1. Create a free account at [cloudinary.com](https://cloudinary.com)
2. Copy **Cloud name**, **API Key**, and **API Secret** from the dashboard
3. Add them to `.env` as `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`

### 5. Push schema & seed

```bash
npm run db:push     # Creates tables in your Supabase database
npm run db:seed     # Seeds an admin user + sample posts
```

### 6. Run development server

```bash
npm run dev
# → http://localhost:3000
```

### 7. Access the admin panel

```
URL:      http://localhost:3000/admin
Email:    (value of ADMIN_EMAIL in .env)
Password: (value of ADMIN_PASSWORD in .env)
```

---

## Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `DATABASE_URL` | Yes | Supabase pooler connection string (port 6543) |
| `DIRECT_URL` | Yes | Supabase direct connection string (port 5432, for migrations) |
| `SESSION_SECRET` | Yes | 32+ character random string for cookie encryption |
| `ADMIN_EMAIL` | Yes | Admin login email (used during seed only) |
| `ADMIN_PASSWORD` | Yes | Admin login password (used during seed only) |
| `CLOUDINARY_CLOUD_NAME` | Yes | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | Yes | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | Yes | Cloudinary API secret |
| `NEXT_PUBLIC_SITE_URL` | Yes | Full site URL (e.g. `https://neevapradhan.com`) |
| `NEXT_PUBLIC_GA_ID` | No | Google Analytics measurement ID |

Generate a secure session secret:

```bash
openssl rand -base64 32
```

---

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
│   ├── daya-foundation/page.tsx       # Organisation page
│   ├── aol-corporate-nepal/page.tsx   # Organisation page
│   ├── rotary-midtown/page.tsx        # Organisation page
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
│   ├── auth.ts                        # Session helpers
│   ├── cloudinary.ts                  # Cloudinary client
│   ├── data.ts                        # Static portfolio content
│   ├── prisma.ts                      # Prisma singleton
│   ├── session.ts                     # Iron-session config
│   └── utils.ts                       # Slugify, dates, colours
├── middleware.ts                       # Admin route protection
├── prisma/
│   ├── schema.prisma                  # DB models
│   └── seed.ts                        # Sample data
├── styles/globals.css
└── types/index.ts
```

---

## API Reference

### Posts

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/posts` | Public | Published posts (add `?admin=true` for all) |
| `GET` | `/api/posts?featured=true` | Public | Featured posts |
| `GET` | `/api/posts?category=MINDFULNESS` | Public | Filter by category |
| `POST` | `/api/posts` | Admin | Create post |
| `GET` | `/api/posts/:id` | Public | Get by id or slug |
| `PATCH` | `/api/posts/:id` | Admin | Update fields |
| `DELETE` | `/api/posts/:id` | Admin | Delete post |

### Images

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/upload` | Admin | Upload image to Cloudinary, returns `{ url }` |

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/login` | Login with `{ email, password }` |
| `POST` | `/api/auth/logout` | Destroy session |

### Other

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/newsletter` | Subscribe with `{ email, name? }` |
| `POST` | `/api/contact` | Contact form submission |

---

## Database Schema

| Model | Purpose | Key Fields |
|-------|---------|-----------|
| `Post` | Blog content | title, slug, excerpt, content, coverImage, category, status, featured, tags, publishedAt |
| `Newsletter` | Subscriber list | email, name, active |
| `AdminUser` | Login accounts | email, passwordHash |

**Categories:** WRITING · MINDFULNESS · CULTURE · LEADERSHIP · PHILANTHROPY · PERSONAL  
**Statuses:** DRAFT · PUBLISHED · ARCHIVED

---

## Scripts

```bash
npm run dev          # Development server (Turbopack)
npm run build        # Production build (runs prisma generate first)
npm run start        # Start production server
npm run lint         # ESLint

npm run db:push      # Sync Prisma schema to database (no migration files)
npm run db:studio    # Open Prisma Studio (visual DB browser)
npm run db:seed      # Seed admin user + sample posts
```

---

## Deployment (Vercel)

1. Push repo to GitHub
2. Import project at [vercel.com/new](https://vercel.com/new)
3. Add all environment variables from `.env.example` in the Vercel dashboard
4. Deploy — Vercel runs `npm run build` which includes `prisma generate`

The Supabase connection pooler URL (`?pgbouncer=true`) is required for serverless environments. Use the direct URL only for `DIRECT_URL`.

---

## Design System

| Token | Value |
|-------|-------|
| Primary Gold | `#8B7500` |
| Gold Light | `#CBAA20` |
| Forest Green | `#2C5F2D` |
| Cream Background | `#F9F7F2` |
| Heading Font | Playfair Display |
| Body Font | Lato |
| Accent Font | Cormorant Garamond |

---

## Production Checklist

- [ ] Strong `SESSION_SECRET` (32+ chars, never committed)
- [ ] Supabase project created, connection strings in `.env`
- [ ] Cloudinary account set up, credentials in `.env`
- [ ] `npm run db:push && npm run db:seed` run against production DB
- [ ] Admin password changed from seed default
- [ ] `NEXT_PUBLIC_SITE_URL` set to production domain
- [ ] Environment variables added to Vercel dashboard
- [ ] Contact form wired to email provider (Resend / SendGrid) in `app/api/contact/route.ts`
