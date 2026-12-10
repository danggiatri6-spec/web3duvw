import { Injectable, NotFoundException } from "@nestjs/common";
import { randomUUID } from "node:crypto";
import type { CreateWorldDto } from "./create-world.dto";
import type { WorldRecord, WorldVisibility } from "./worlds.types";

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

  create(input: CreateWorldDto) {
    const now = new Date().toISOString();
    const world: WorldRecord = {
      id: randomUUID(),
      creatorId: input.creatorId.trim(),
      title: input.title.trim(),
      description: input.description?.trim(),
      visibility: input.visibility ?? "private",
      status: "draft",
      createdAt: now,
      updatedAt: now,
    };
    this.worlds.unshift(world);
    return world;
  }
}
