# Creator publishing lifecycle

## Creator profile

A creator profile is separate from authentication credentials. Public profile
fields are display name, handle, biography, avatar, banner and optional website.
Account status and verification status are operational metadata and must never
be accepted as writable public profile fields.

## Asset lifecycle

`upload_pending → processing → ready` or `rejected`.

- Uploads use short-lived signed URLs issued by the API after authorization.
- The API verifies ownership, size and allowed media type before issuing a URL.
- Processing workers inspect file signatures, scan for malware, and generate
  optimized derivatives and thumbnails.
- A client-supplied MIME type or file extension is not proof of file contents.
- Keep original files private until processing and moderation checks complete.

## World listing lifecycle

`draft → in_review → published`, with a rejection path to `rejected` and
an owner-initiated archive path to `archived`.

A listing can be public only when its world is publishable and moderation has
approved the listing. Store moderation decisions separately from creator-
editable listing metadata. Re-submission after material edits should return
the listing to review.

## Initial product boundary

The first release models creator profiles, asset metadata and listings. It
does not include payments, payouts, wallet custody, public file uploads or
automated content approval. Payment and high-risk content policies require a
separate compliance review before implementation.
