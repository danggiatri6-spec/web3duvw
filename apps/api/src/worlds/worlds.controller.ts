import { BadRequestException, Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { WorldsService } from "./worlds.service";
import { CreateWorldDto } from "./create-world.dto";

@Controller("worlds")
export class WorldsController {
  constructor(private readonly worlds: WorldsService) {}

  @Get()
  list(@Query("visibility") visibility?: string) {
    if (visibility && !["private", "unlisted", "public"].includes(visibility)) {
      throw new BadRequestException("visibility must be private, unlisted, or public");
    }
    return { data: this.worlds.list(visibility as "private" | "unlisted" | "public" | undefined) };
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.worlds.get(id);
  }

  @Post()
  create(@Body() input: CreateWorldDto) {
    return this.worlds.create(input);
  }
}
