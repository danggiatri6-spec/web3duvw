# Worlds API

All routes are mounted below `/api/v1`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/worlds` | List up to 50 published public worlds |
| GET | `/worlds/:id` | Read a published public world by UUID |

The API persists world records in PostgreSQL through Prisma. Apply the checked-in
migration with `pnpm --filter @world/api db:deploy`; generate the client with
`pnpm --filter @world/api db:generate`. Configure `DATABASE_URL` and
`WEB_ORIGINS` in the API environment. Local PostgreSQL is defined in
`infrastructure/docker-compose.yml`.

Unauthenticated reads are strictly limited to records with both
`visibility=public` and `status=published`. Private and unlisted worlds are
never returned by the discovery endpoints. World creation is intentionally not
exposed until authentication, creator identity binding, ownership checks,
rate limiting and audit logging are implemented. Do not add public write routes
that trust a caller-supplied creatorId.
