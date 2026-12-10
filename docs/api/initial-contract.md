# Initial API contract

Base path: `/api/v1`. JSON over HTTPS. OpenAPI is the source of truth once the NestJS application is bootstrapped.

## Initial endpoints

| Method | Path | Purpose |
|---|---|---|
| GET | /health | Liveness/readiness status |
| GET | /worlds | Public world discovery; cursor pagination |
| GET | /worlds/:worldId | Public world metadata |
| GET | /creators/:creatorId | Public creator profile |
| POST | /creator/worlds | Create a draft world (authenticated creator) |
| PATCH | /creator/worlds/:worldId | Update an owned draft |
| POST | /assets/upload-intents | Request a short-lived signed upload URL |
| POST | /assets/:assetId/complete | Finalize and validate uploaded asset |

## Contract conventions

- IDs are opaque strings; timestamps are ISO 8601 UTC.
- List endpoints return `{ data, nextCursor }`.
- Mutations validate DTOs and enforce ownership server-side.
- Asset upload intents return a short-lived URL and required headers, never storage credentials.
- Error responses use a stable shape: `{ statusCode, code, message, requestId }`.

Authentication provider, ORM, and exact schema are decisions for the backend workstream and must be recorded in ADRs before implementation.
