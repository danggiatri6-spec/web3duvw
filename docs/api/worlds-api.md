# Worlds API

All routes are mounted below `/api/v1`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/worlds` | List up to 50 published worlds; optional visibility filter |
| GET | `/worlds/:id` | Read a world by UUID |
| POST | `/worlds` | Create a draft world |

The API persists world records in PostgreSQL through Prisma. Apply the checked-in
migration with `pnpm --filter @world/api db:deploy`; generate the client with
`pnpm --filter @world/api db:generate`. Configure `DATABASE_URL` and
`WEB_ORIGINS` in the API environment. Local PostgreSQL is defined in
`infrastructure/docker-compose.yml`.

The create DTO validates title, caller-supplied creator ID, description and
visibility. This is not yet safe for public writes: creatorId is not bound to
an authenticated identity, ownership checks and authentication are absent,
and rate limiting/audit logging still need implementation. Do not expose POST
to untrusted users until those controls exist.
