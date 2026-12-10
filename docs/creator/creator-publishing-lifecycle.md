# Creator publishing lifecycle

## Creator profile

A creator profile is separate from authentication credentials. Public profile
fields are display name, handle, biography, avatar, banner and optional website.
Account status and verification status are operational metadata and must never
be accepted as writable public profile fields.

## Asset lifecycle

`upload_pending → processing → ready` or `rejected`.

1. The API authorizes the creator and creates a pending asset record.
2. A short-lived signed upload URL is scoped to one generated storage key.
3. The browser uploads directly to private object storage.
4. A completion endpoint queues inspection; it does not mark the asset ready.
5. Workers inspect file signatures, scan for malware, enforce parser resource
   limits and generate optimized derivatives and thumbnails.
6. A separate moderation decision controls whether the asset can be published.

Client-provided MIME types and file extensions are hints, not proof of content.
The worker must compare detected signatures against the configured allowlist.
Never expose storage credentials or accept a client-chosen bucket/key. Signed
URLs must expire, be single-purpose where supported, and be excluded from logs.

Asset policy should be configuration-driven by asset kind. Final MIME allowlists,
file-size limits, polygon/texture/audio budgets and conversion profiles remain
product and infrastructure decisions; do not silently hard-code them in clients.

## World listing lifecycle

`draft → in_review → published`, with a rejection path to `rejected` and
an owner-initiated archive path to `archived`.

A listing can be public only when its world is publishable and moderation has
approved the listing. Store moderation decisions as append-only events separate
from creator-editable listing metadata. Re-submission after material edits
should return the listing to review. A moderation event records the reviewer,
subject, decision, reason code and timestamp.

## Initial product boundary

The current domain model defines profiles, asset metadata, inspection results,
moderation events and listings. It does not enable public file uploads,
automated content approval, payments, payouts or wallet custody. Payment and
high-risk content policies require a separate compliance review.

## Allowed listing transitions

| Current state | Allowed next state | Authority |
|---|---|---|
| draft | in_review | owning creator |
| rejected | draft | owning creator, after edits |
| in_review | published | moderator approval only |
| in_review | rejected | moderator only |
| in_review | draft | moderator requests changes |
| published | archived | owning creator or authorized moderator |
| archived | draft | owning creator, if policy permits |

The API must reject all other transitions, including creator attempts to set
`published`, `in_review`, moderation outcomes or publication timestamps
through a generic update endpoint. A state transition and its moderation event
must be committed atomically. Every transition records actor, timestamp,
previous state, next state and a reason code. Published marketplace queries
must additionally verify that the linked world remains public and published.
