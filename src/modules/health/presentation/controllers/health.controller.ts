import { Controller, Get } from "@nestjs/common";
import {
  HealthCheckService,
  HealthCheck,
  MemoryHealthIndicator,
  DiskHealthIndicator,
} from "@nestjs/terminus";
import { DatabaseHealthIndicator } from "../../infrastructure/indicators/db.indicator";
import { RedisHealthIndicator } from "../../infrastructure/indicators/redis.indicator";
import { SkipAuth } from "../../../../common/decorators/skip-auth.decorator";

@Controller("health")
export class HealthController {
  constructor(
    private readonly health: HealthCheckService,
    private readonly db: DatabaseHealthIndicator,
    private readonly redis: RedisHealthIndicator,
    private readonly memory: MemoryHealthIndicator,
    private readonly disk: DiskHealthIndicator,
  ) {}

  @SkipAuth()
  @Get("live")
  @HealthCheck()
  checkLive() {
    return this.health.check([
      () => this.memory.checkHeap("memory_heap", 150 * 1024 * 1024), // 150MB
    ]);
  }

  @SkipAuth()
  @Get("ready")
  @HealthCheck()
  checkReady() {
    return this.health.check([
      () => this.db.isHealthy("database"),
      () => this.redis.isHealthy("redis"),
      () =>
        this.disk.checkStorage("disk", { path: "/", thresholdPercent: 0.9 }),
    ]);
  }
}
