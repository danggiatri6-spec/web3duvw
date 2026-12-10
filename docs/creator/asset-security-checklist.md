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
