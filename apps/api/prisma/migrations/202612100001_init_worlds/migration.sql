CREATE TYPE "WorldVisibility" AS ENUM ('private', 'unlisted', 'public');
CREATE TYPE "WorldStatus" AS ENUM ('draft', 'published', 'archived');

CREATE TABLE "worlds" (
  "id" UUID NOT NULL,
  "creator_id" VARCHAR(80) NOT NULL,
  "title" VARCHAR(100) NOT NULL,
  "description" VARCHAR(2000),
  "visibility" "WorldVisibility" NOT NULL DEFAULT 'private',
  "status" "WorldStatus" NOT NULL DEFAULT 'draft',
  "created_at" TIMESTAMPTZ(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMPTZ(3) NOT NULL,
  CONSTRAINT "worlds_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "worlds_visibility_status_updated_at_idx"
  ON "worlds"("visibility", "status", "updated_at");
CREATE INDEX "worlds_creator_id_updated_at_idx"
  ON "worlds"("creator_id", "updated_at");
