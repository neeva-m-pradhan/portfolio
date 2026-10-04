# API Reference

All admin-only routes require a valid `neeva-admin-session` cookie (see
[ARCHITECTURE.md](./ARCHITECTURE.md#auth-model)).

## Posts

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/posts` | Public | Published posts (add `?admin=true` for all) |
| `GET` | `/api/posts?featured=true` | Public | Featured posts |
| `GET` | `/api/posts?category=MINDFULNESS` | Public | Filter by category |
| `GET` | `/api/posts?q=term&page=2&pageSize=9` | Public | Search title/excerpt; paginate (`pageSize` max 100) |
| `GET` | `/api/posts?admin=true&status=DRAFT` | Admin | All statuses, newest-edited first; adds `counts` per status |
| `POST` | `/api/posts` | Admin | Create post |
| `GET` | `/api/posts/:id` | Public | Get by id or slug |
| `PATCH` | `/api/posts/:id` | Admin | Update fields |
| `DELETE` | `/api/posts/:id` | Admin | Delete post |

## Images

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `POST` | `/api/upload` | Admin | Upload image to Cloudinary, returns `{ url }` |

## Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/auth/login` | Login with `{ email, password }` |
| `POST` | `/api/auth/logout` | Destroy session |

## Other

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/newsletter` | Subscribe with `{ email, name? }` |
| `POST` | `/api/contact` | Contact form submission |
