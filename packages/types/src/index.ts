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
