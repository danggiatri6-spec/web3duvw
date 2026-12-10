import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import type { CreateWorldInput, WorldRecord, WorldVisibility } from "./worlds.types";

const VISIBILITIES: WorldVisibility[] = ["private", "unlisted", "public"];

@Injectable()
export class WorldsService {
  // Temporary in-memory store; replace with a repository before multi-instance deployment.
  private readonly worlds: WorldRecord[] = [];

  list(visibility?: WorldVisibility) {
    return this.worlds.filter((world) => !visibility || world.visibility === visibility);
  }

  get(id: string) {
    const world = this.worlds.find((item) => item.id === id);
    if (!world) throw new NotFoundException("World not found");
    return world;
  }

  create(input: CreateWorldInput) {
    const title = input.title?.trim();
    const creatorId = input.creatorId?.trim();
    if (!title || title.length > 100) {
      throw new BadRequestException("title is required and must be at most 100 characters");
    }
    if (!creatorId || creatorId.length > 80) {
      throw new BadRequestException("creatorId is required and must be at most 80 characters");
    }
    const visibility = input.visibility ?? "private";
    if (!VISIBILITIES.includes(visibility)) {
      throw new BadRequestException("visibility must be private, unlisted, or public");
    }
    const now = new Date().toISOString();
    const world: WorldRecord = {
      id: randomUUID(),
      creatorId,
      title,
      description: input.description?.trim().slice(0, 2000),
      visibility,
      status: "draft",
      createdAt: now,
      updatedAt: now,
    };
    this.worlds.unshift(world);
    return world;
  }
}
