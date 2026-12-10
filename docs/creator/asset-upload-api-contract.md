# Creator asset upload protocol (contract only)

This document defines the intended API boundary. It is **not an enabled upload endpoint**.

## Request intent

The authenticated client submits `CreateAssetUploadIntentRequest` with a display filename, declared MIME type, byte size, asset kind and optional SHA-256 checksum. The server must derive the creator identity from the authenticated session; it must never trust a client-supplied creator ID or storage key.

## Server checks before issuing a grant

1. Verify the creator account is active and owns the target workspace.
2. Enforce per-account and per-IP quotas, allowed asset kind/MIME pairs and byte limits.
3. Generate an unpredictable object key server-side and create an asset in `upload_pending` state.
4. Return a single-object, short-lived `AssetUploadGrant` with a bounded content length and required headers.
5. Keep the bucket private. The grant must not allow listing, reading, overwriting other keys or setting public ACLs.

## Completion and quarantine

After upload, a separate authenticated completion request must verify object existence, actual byte count, checksum and file signature. The asset remains unavailable to public world rendering until malware scanning, isolated parsing/transcoding and moderation requirements have completed. Failed or expired uploads are quarantined and eventually cleaned up.

Signed upload URLs are bearer credentials: never persist them in creator profiles, analytics, logs or moderation notes. Revoke outstanding grants when an account is restricted or suspended.

## Current implementation status

The repository currently contains shared contract types and this design only. There is no upload-intent controller, storage integration, signed URL issuer or completion endpoint. Do not enable client uploads until authentication, authorization, quotas, private storage and inspection workers are implemented and tested.
