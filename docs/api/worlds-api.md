# Worlds API (initial)

All routes are mounted below `/api/v1`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/worlds` | List worlds; optional `visibility` filter |
| GET | `/worlds/:id` | Read one world |
| POST | `/worlds` | Create a draft world |

Example request:

```json
{
  "creatorId": "creator-demo",
  "title": "My first world",
  "description": "A small interactive space",
  "visibility": "private"
}
```

The API enables Nest's global validation pipe with whitelist and rejection of
unknown fields. The create DTO validates title, creator ID, description and
visibility. CORS origins are configured by the comma-separated `WEB_ORIGINS`
environment variable; local development defaults to `http://localhost:5173`.

The first implementation still uses an in-memory store: data is lost on process
restart and is not shared across instances. Authentication, authorization,
ownership checks, persistent storage, rate limiting and audit logging must be
added before public write access. The creatorId is currently caller-supplied
and is not an authenticated identity.
