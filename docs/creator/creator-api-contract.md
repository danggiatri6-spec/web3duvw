# Creator and marketplace contract (draft)

This contract is a shared domain proposal for the creator and API workstreams. It is not yet an implemented endpoint specification.

## Profile

- GET /api/v1/creators/:handle — public profile projection.
- PATCH /api/v1/creator/me — authenticated creator-editable fields only.

## Assets

- POST /api/v1/creator/assets/upload-intents — request a short-lived upload.
- POST /api/v1/creator/assets/:id/complete — finalize and queue inspection.
- GET /api/v1/creator/assets — list assets owned by the current creator.

## Listings

- POST /api/v1/creator/listings — create a draft listing.
- PATCH /api/v1/creator/listings/:id — edit an owned draft.
- POST /api/v1/creator/listings/:id/submit — request moderation review.
- GET /api/v1/marketplace/listings — browse published listings only.

## Moderation boundary

Moderation is an independent server-side decision, not a client-editable listing field. Each decision should be an append-only event containing:

- subject type and subject ID (creator, asset, world, or listing);
- decision (approve, reject, request changes, suspend);
- reason code and optional reviewer note;
- reviewer identity and timestamp;
- policy/version identifier used for the decision.

Only an authorized moderator can create a decision. Creator APIs may read the latest decision and actionable reason, but must not update or delete decision history. Public marketplace responses expose approved, published listings only.

## Trust and ownership rules

The authenticated principal determines creator identity. Never accept creatorId, verification status, moderation status, storage keys, publication timestamps, or payout state as authoritative client input. Every read and write of a creator-owned asset or listing must include an ownership check. Admin and moderator actions use separate roles and audit records.

These routes remain proposals. They must not be exposed until authentication, authorization, persistence, audit logging, quotas and asset inspection are implemented and tested. Payments, payouts and wallet custody are out of scope.
