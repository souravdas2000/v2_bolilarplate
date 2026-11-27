import { Injectable } from "@nestjs/common";
import {
  HealthIndicator,
  HealthIndicatorResult,
  HealthCheckError,
} from "@nestjs/terminus";
import { CacheService } from "../../../../infrastructure/cache/cache.service";

@Injectable()
export class RedisHealthIndicator extends HealthIndicator {
  constructor(private readonly cacheService: CacheService) {
    super();
  }

  async isHealthy(key: string): Promise<HealthIndicatorResult> {
    const isHealthy = await this.cacheService.ping();
    if (isHealthy) {
      return this.getStatus(key, true);
    }
    throw new HealthCheckError(
      "Redis health check failed",
      this.getStatus(key, false),
    );
  }
}
