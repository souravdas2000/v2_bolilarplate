import { Global, Module } from "@nestjs/common";
import { CacheService } from "./cache.service";
import { AppConfigService } from "../../config/config.service";
import Redis from "ioredis";

@Global()
@Module({
  providers: [
    {
      provide: "REDIS_CLIENT",
      useFactory: (config: AppConfigService) => {
        const url = config.redisUrl;
        if (url) {
          return new Redis(url);
        }

        return new Redis({
          host: config.redisHost,
          port: config.redisPort,
          username: config.redisUsername,
          password: config.redisPassword,
        });
      },
      inject: [AppConfigService],
    },
    CacheService,
  ],
  exports: ["REDIS_CLIENT", CacheService],
})
export class CacheModule {}
