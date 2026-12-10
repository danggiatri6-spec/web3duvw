# Creator and marketplace contract (draft)

This contract is a shared domain proposal for the creator workstream and API
workstream. It is not yet an implemented endpoint specification.

## Profile

- `GET /api/v1/creators/:handle` — public profile projection.
- `PATCH /api/v1/creator/me` — authenticated creator-editable fields only.

## Assets

- `POST /api/v1/creator/assets/upload-intents` — request a short-lived upload.
- `POST /api/v1/creator/assets/:id/complete` — finalize and queue inspection.
- `GET /api/v1/creator/assets` — list assets owned by the current creator.

## Listings

- `POST /api/v1/creator/listings` — create a draft listing.
- `PATCH /api/v1/creator/listings/:id` — edit an owned draft.
- `POST /api/v1/creator/listings/:id/submit` — request moderation review.
- `GET /api/v1/marketplace/listings` — browse published listings only.

Every write route requires authentication and ownership checks. Moderation
state, verification state, creator identity and publication timestamps are
server-controlled. Upload intent endpoints must enforce quotas and signed URL
expiry. These routes should be implemented only after the API auth and storage
designs are agreed.
