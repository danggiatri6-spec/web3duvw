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

The first implementation uses an in-memory store and is for local integration
only. Data is lost when the API process restarts and is not shared across
instances. Authentication, authorization, persistent storage, rate limiting,
and DTO validation pipes must be added before public write access. The service
performs basic field validation but does not establish creator ownership.
