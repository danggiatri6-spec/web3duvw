export type WorldVisibility = "private" | "unlisted" | "public";
export type WorldStatus = "draft" | "published" | "archived";

export interface WorldRecord {
  id: string;
  creatorId: string;
  title: string;
  description?: string;
  visibility: WorldVisibility;
  status: WorldStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CreateWorldInput {
  creatorId: string;
  title: string;
  description?: string;
  visibility?: WorldVisibility;
}
