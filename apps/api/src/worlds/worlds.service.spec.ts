import { NotFoundException } from "@nestjs/common";
import { WorldsService } from "./worlds.service";
import type { PrismaService } from "../database/prisma.service";

describe("WorldsService", () => {
  const prisma = {
    world: {
      findMany: jest.fn(),
      findFirst: jest.fn(),
    },
  };
  const service = new WorldsService(prisma as unknown as PrismaService);

  beforeEach(() => jest.clearAllMocks());

  it("lists only published public worlds", async () => {
    prisma.world.findMany.mockResolvedValue([]);
    await service.list("public");
    expect(prisma.world.findMany).toHaveBeenCalledWith({
      where: { visibility: "public", status: "published" },
      orderBy: { updatedAt: "desc" },
      take: 50,
    });
  });

  it("does not query private or unlisted worlds through the public list", async () => {
    expect(await service.list("private")).toEqual([]);
    expect(await service.list("unlisted")).toEqual([]);
    expect(prisma.world.findMany).not.toHaveBeenCalled();
  });

  it("returns a published public world by id", async () => {
    const world = { id: "world-1", visibility: "public", status: "published" };
    prisma.world.findFirst.mockResolvedValue(world);
    await expect(service.get("world-1")).resolves.toEqual(world);
    expect(prisma.world.findFirst).toHaveBeenCalledWith({
      where: { id: "world-1", visibility: "public", status: "published" },
    });
  });

  it("returns not found for private or missing worlds", async () => {
    prisma.world.findFirst.mockResolvedValue(null);
    await expect(service.get("private-world")).rejects.toBeInstanceOf(NotFoundException);
  });
});
