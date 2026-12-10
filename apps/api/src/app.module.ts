import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { WorldsModule } from "./worlds/worlds.module";
import { PrismaModule } from "./database/prisma.module";

@Module({
  imports: [PrismaModule, WorldsModule],
  controllers: [HealthController],
})
export class AppModule {}
