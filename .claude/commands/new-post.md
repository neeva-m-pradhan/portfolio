---
description: Draft a new blog post for the Post model, matching the site's tone and structure
---

Arguments (`$ARGUMENTS`): a topic or rough idea for the post.

Write a new blog post matching the tone, structure, and HTML formatting of
existing posts in `prisma/seed.ts` (short `<p>` paragraphs, `<h2>` section
headers, no `<h1>`, occasional `<em>`). Pick one `Category` from
`prisma/schema.prisma` that fits — see `docs/PORTFOLIO.md` for what each
category is used for (e.g. `MINDFULNESS` for Art of Living content,
`CULTURE` for Daya Foundation, `LEADERSHIP` for Rotary).

Produce:
- `title`, `slug` (kebab-case, matches `slugify` conventions used elsewhere)
- `excerpt` (one or two sentences)
- `content` (HTML string, as in `prisma/seed.ts`)
- `category`, `readTime` (minutes, integer), `tags` (JSON array as a string)

Ask me whether this should be added directly through the `/admin/posts/new`
UI (preferred for one-off posts, since it goes through the real API/DB) or
appended to `prisma/seed.ts` (only if it's meant to ship as seed data for
every environment). Don't touch the database yourself.
