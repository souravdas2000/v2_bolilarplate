import { Module } from "@nestjs/common";
import { TerminusModule } from "@nestjs/terminus";
import { HealthController } from "./presentation/controllers/health.controller";
import { DatabaseHealthIndicator } from "./infrastructure/indicators/db.indicator";
import { RedisHealthIndicator } from "./infrastructure/indicators/redis.indicator";

@Module({
  imports: [TerminusModule],
  controllers: [HealthController],
  providers: [DatabaseHealthIndicator, RedisHealthIndicator],
})
export class HealthModule {}
