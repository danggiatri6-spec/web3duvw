import { Injectable, NotFoundException } from "@nestjs/common";
import { PrismaService } from "../database/prisma.service";
import type { CreateWorldDto } from "./create-world.dto";
import type { WorldVisibility } from "./worlds.types";

@Injectable()
export class WorldsService {
  constructor(private readonly prisma: PrismaService) {}

  list(visibility?: WorldVisibility) {
    return this.prisma.world.findMany({
      where: visibility ? { visibility, status: "published" } : undefined,
      orderBy: { updatedAt: "desc" },
      take: 50,
    });
  }

  async get(id: string) {
    const world = await this.prisma.world.findUnique({ where: { id } });
    if (!world) throw new NotFoundException("World not found");
    return world;
  }

  create(input: CreateWorldDto) {
    return this.prisma.world.create({
      data: {
        creatorId: input.creatorId.trim(),
        title: input.title.trim(),
        description: input.description?.trim(),
        visibility: input.visibility ?? "private",
        status: "draft",
      },
    });
  }
}
