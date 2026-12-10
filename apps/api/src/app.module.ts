import { Module } from "@nestjs/common";
import { HealthController } from "./health.controller";
import { WorldsModule } from "./worlds/worlds.module";

@Module({
  imports: [WorldsModule],
  controllers: [HealthController],
})
export class AppModule {}
