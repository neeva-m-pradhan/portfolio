# Portfolio Content

This site is Neeva M. Pradhan's public portfolio. This doc describes the
real-world subject matter behind the pages and static content, for anyone
(human or AI agent) editing copy without prior context.

## Identity (`lib/data.ts`)

| Field | Value |
|-------|-------|
| Full name | Neeva Mathema Pradhan |
| Headline | Author · Lifelong Seeker · Philanthropist |
| Location | Kathmandu, Nepal |
| Site | https://neevampradhan.com |

Static, non-database content (identity, impact stats, organizations) lives in
`lib/data.ts`. Dynamic content (blog posts) comes from the database via
`/api/posts` — see [ARCHITECTURE.md](./ARCHITECTURE.md).

## Organizations represented

Each has its own page under `app/`:

| Org | Route | Role |
|-----|-------|------|
| Art of Living Corporate Programs | `/aol-corporate-nepal` | National Director & International Trainer — workplace mindfulness/leadership programs |
| Daya Foundation | `/daya-foundation` | Cultural preservation (Nepali heritage, crafts, artisans) |
| Rotary Club of Kathmandu Mid-Town | `/rotary-midtown` | 36+ years of service; past Club President |

## Other pages

| Route | Purpose |
|-------|---------|
| `/` | Homepage — hero, impact stats, featured writings |
| `/about` | Bio |
| `/portfolio` | Grid of work/projects |
| `/writings` | Blog listing (published `Post` rows) |
| `/writings/[slug]` | Single post |
| `/contact` | Contact form → `/api/contact` |

## Blog categories (`Category` enum, `prisma/schema.prisma`)

`WRITING · MINDFULNESS · CULTURE · LEADERSHIP · PHILANTHROPY · PERSONAL`

These map to the subject areas above — e.g. `MINDFULNESS` for Art of Living
content, `CULTURE` for Daya Foundation, `LEADERSHIP` for Rotary.

## Design system

| Token | Value |
|-------|-------|
| Primary Gold | `#8B7500` |
| Gold Light | `#CBAA20` |
| Forest Green | `#2C5F2D` |
| Cream Background | `#F9F7F2` |
| Heading Font | Playfair Display |
| Body Font | Lato |
| Accent Font | Cormorant Garamond |

Defined in `tailwind.config.ts`, consumed via the `@config` directive in
`styles/globals.css` (Tailwind v4).
