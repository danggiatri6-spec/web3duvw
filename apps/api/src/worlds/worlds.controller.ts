import { BadRequestException, Controller, Get, Header, Param, ParseUUIDPipe, Query } from "@nestjs/common";
import { WorldsService } from "./worlds.service";

@Controller("worlds")
export class WorldsController {
  constructor(private readonly worlds: WorldsService) {}

  @Get()
  @Header("Cache-Control", "public, max-age=30, stale-while-revalidate=60")
  list(@Query("visibility") visibility?: string) {
    if (visibility && !["private", "unlisted", "public"].includes(visibility)) {
      throw new BadRequestException("visibility must be private, unlisted, or public");
    }
    return this.worlds.list(visibility as "private" | "unlisted" | "public" | undefined).then((data) => ({ data }));
  }

  @Get(":id")
  @Header("Cache-Control", "public, max-age=30, stale-while-revalidate=60")
  get(@Param("id", new ParseUUIDPipe({ version: "4" })) id: string) {
    return this.worlds.get(id);
  }
}
