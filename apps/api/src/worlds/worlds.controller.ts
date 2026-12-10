import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { WorldsService } from "./worlds.service";
import type { CreateWorldInput, WorldVisibility } from "./worlds.types";

@Controller("worlds")
export class WorldsController {
  constructor(private readonly worlds: WorldsService) {}

  @Get()
  list(@Query("visibility") visibility?: WorldVisibility) {
    return { data: this.worlds.list(visibility) };
  }

  @Get(":id")
  get(@Param("id") id: string) {
    return this.worlds.get(id);
  }

  @Post()
  create(@Body() input: CreateWorldInput) {
    return this.worlds.create(input);
  }
}
