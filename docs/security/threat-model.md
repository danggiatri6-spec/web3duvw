# WORLD initial threat model

## Assets to protect

- User accounts, sessions and creator identity.
- Private worlds, unpublished assets and signed upload URLs.
- Public listings and moderation decisions.
- API credentials, deployment secrets and infrastructure configuration.
- Integrity and availability of the 3D asset delivery pipeline.

## Trust boundaries

1. Browser to API: all client input is untrusted; enforce authentication,
   authorization, validation, quotas and rate limits server-side.
2. Browser to object storage: use short-lived, scoped upload URLs; never expose
   storage credentials or permit arbitrary bucket/key selection.
3. Uploaded files to processing workers: treat every file as hostile; verify
   signatures, scan, enforce decompression and resource limits, and isolate
   parsers/converters.
4. Creator to marketplace: creator-provided descriptions, thumbnails, tags
   and assets require output encoding and moderation workflows.
5. CI to deployment: use least-privilege tokens, protected environments and
   repository secrets; never commit credentials.

## Priority controls before public launch

- Authentication, session security and per-resource ownership checks.
- Schema validation, request size limits and rate limiting.
- Private-by-default storage, signed URL expiry and upload quotas.
- Malware scanning and safe media conversion for uploaded assets.
- Content moderation and an auditable review trail.
- Dependency updates, secret scanning, CodeQL and branch protection.
- Structured logs without tokens, passwords or unnecessary personal data.
- Backups, restore drills, incident response and dependency recovery plans.

## Explicit exclusions in the scaffold

No payment processing, wallet custody, payout handling or public asset upload
is enabled. These require separate security, legal and provider-policy reviews.
