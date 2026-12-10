import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import type { WorldVisibility } from "./worlds.types";

@Injectable()
export class WorldsService {
  constructor(private readonly prisma: PrismaService) {}

  list(visibility?: WorldVisibility) {
    // This route is public and deliberately never returns private or unlisted records.
    if (visibility && visibility !== "public") return Promise.resolve([]);
    return this.prisma.world.findMany({
      where: { visibility: "public", status: "published" },
      orderBy: { updatedAt: "desc" },
      take: 50,
    });
  }

  async get(id: string) {
    const world = await this.prisma.world.findFirst({
      where: { id, visibility: "public", status: "published" },
    });
    if (!world) throw new NotFoundException("World not found");
    return world;
  }
}
