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

## Implementation acceptance checklist

Before any creator write route is enabled, its pull request must demonstrate all of the following:

- [ ] The session/token is validated server-side and the creator ID is read only from the authenticated principal.
- [ ] DTO validation rejects unknown or privileged fields, including `creatorId`, `role`, `verified`, `moderationStatus`, `storageKey`, `publishedAt` and payout fields.
- [ ] Ownership is checked in the same service operation that reads or mutates the target record; an ID supplied by a caller is never proof of ownership.
- [ ] Cross-creator access tests cover both read and write attempts and return a non-enumerating not-found response where appropriate.
- [ ] Moderator actions require a distinct server-side role and append an immutable audit event.
- [ ] Upload intents are short-lived, size/type constrained, scoped to one creator, and followed by malware/content inspection before publication.
- [ ] Rate limits, abuse reporting, retention rules and operational audit logging are documented and tested.

A green typecheck or DTO test alone does not satisfy this checklist. Routes remain disabled until the complete authorization and persistence path is reviewed.

## Upload inspection lifecycle

An upload intent is not a published asset. The expected server-side lifecycle is:

1. Create an intent for the authenticated creator with an allow-listed media type, maximum byte size, expiry and generated object key.
2. Issue a short-lived, single-purpose upload authorization. Never accept a caller-selected bucket, arbitrary object key or public ACL.
3. On completion, verify the object exists and its observed size/type matches the intent. Treat client MIME headers as hints only.
4. Keep the asset quarantined while malware scanning, file signature checks, archive-bomb limits and format-specific parsing run.
5. Store inspection results as server-generated state. A failed or pending inspection must not be addressable from public catalogue routes.
6. Only a separately authorized publication workflow may expose a reviewed asset. Preserve inspection and moderation history for audit.

The storage provider, scanner and retention schedule are deployment decisions and must be selected before implementing these routes. Do not substitute a client-side validation result for server inspection.
