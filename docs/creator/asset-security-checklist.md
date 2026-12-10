# Creator asset security checklist

- [ ] Authenticate the uploader and verify ownership on every asset operation.
- [ ] Generate storage keys server-side; never accept arbitrary bucket paths.
- [ ] Keep uploads private and issue narrowly scoped, short-lived upload URLs.
- [ ] Enforce configurable byte, dimension, duration, polygon and decompression limits.
- [ ] Verify file signatures and parse in isolated, resource-limited workers.
- [ ] Scan uploads for malware and quarantine failures.
- [ ] Strip or review embedded metadata where it may expose personal information.
- [ ] Generate thumbnails and optimized derivatives in a controlled pipeline.
- [ ] Keep moderation decisions separate from creator-editable metadata.
- [ ] Exclude signed URLs, secrets and unnecessary personal data from logs.
- [ ] Support takedown, reprocessing and audit history.

- [ ] Apply per-account and per-IP upload quotas before issuing upload credentials.
- [ ] Use short-lived, single-object upload grants with an explicit content-length range and expected MIME type.
- [ ] Validate archive expansion ratio and reject nested archives or path traversal entries.
- [ ] Re-encode raster images and transcode media in isolated workers; never trust client-supplied MIME metadata.
- [ ] Store immutable original hashes and record the scanner/parser version used for each inspection.
- [ ] Make quarantine state non-public by construction; only a completed moderation decision can promote an asset.
- [ ] Revoke outstanding upload grants when an account is suspended or an asset is rejected.
