export type EntityId = string;

export interface CreatorSummary {
  id: EntityId;
  displayName: string;
  handle: string;
  avatarUrl?: string;
}

export type WorldVisibility = "private" | "unlisted" | "public";
export type WorldStatus = "draft" | "processing" | "published" | "archived";

export interface WorldSummary {
  id: EntityId;
  creatorId: EntityId;
  title: string;
  description?: string;
  thumbnailUrl?: string;
  visibility: WorldVisibility;
  status: WorldStatus;
  updatedAt: string;
}

export interface CursorPage<T> {
  data: T[];
  nextCursor: string | null;
}

export type CreatorAccountStatus = "pending" | "active" | "restricted" | "suspended";
export type CreatorVerificationStatus = "not_started" | "pending" | "verified" | "rejected";

export interface CreatorProfile {
  id: EntityId;
  handle: string;
  displayName: string;
  bio?: string;
  avatarUrl?: string;
  bannerUrl?: string;
  websiteUrl?: string;
  accountStatus: CreatorAccountStatus;
  verificationStatus: CreatorVerificationStatus;
  createdAt: string;
  updatedAt: string;
}

export type CreatorAssetKind = "model" | "texture" | "audio" | "image";
export type CreatorAssetStatus = "upload_pending" | "processing" | "ready" | "rejected";

export interface CreatorAsset {
  id: EntityId;
  creatorId: EntityId;
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  kind: CreatorAssetKind;
  status: CreatorAssetStatus;
  storageKey?: string;
  createdAt: string;
}

export interface CreatorAssetPolicy {
  kind: CreatorAssetKind;
  acceptedMimeTypes: string[];
  maxBytes: number;
  requiresMalwareScan: boolean;
  requiresContentReview: boolean;
}

export interface AssetInspectionResult {
  assetId: EntityId;
  detectedMimeType: string;
  fileSignatureValid: boolean;
  malwareScan: "pending" | "clean" | "infected" | "error";
  processingStatus: "pending" | "complete" | "failed";
  inspectedAt?: string;
}

export type ListingStatus = "draft" | "in_review" | "published" | "rejected" | "archived";

export interface WorldListing {
  id: EntityId;
  worldId: EntityId;
  creatorId: EntityId;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  visibility: WorldVisibility;
  status: ListingStatus;
  moderationNote?: string;
  publishedAt?: string;
  updatedAt: string;
}

export type ModerationDecision = "approved" | "rejected" | "needs_changes";

export interface CreatorModerationEvent {
  id: EntityId;
  subjectType: "creator" | "asset" | "listing" | "world";
  subjectId: EntityId;
  reviewerId: EntityId;
  decision: ModerationDecision;
  reasonCode: string;
  note?: string;
  createdAt: string;
}

/** Client request for a server-authorized, single-object upload. */
export interface CreateAssetUploadIntentRequest {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  kind: CreatorAssetKind;
  checksumSha256?: string;
}

/** Short-lived grant returned only after server-side authentication and policy checks. */
export interface AssetUploadGrant {
  assetId: EntityId;
  uploadUrl: string;
  expiresAt: string;
  requiredHeaders: Record<string, string>;
}
