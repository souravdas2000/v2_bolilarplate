import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class AppConfigService {
  constructor(private readonly config: ConfigService) {}

  get<T = unknown>(key: string): T {
    const value = this.config.get<T>(key);
    if (value === undefined) {
      throw new Error(`Configuration key "${key}" is not defined`);
    }
    return value;
  }

  get port(): number {
    return this.config.get<number>("app.port") ?? 3000;
  }

  get nodeEnv(): string {
    return this.config.get<string>("app.env") ?? "development";
  }

  get isProduction(): boolean {
    return this.nodeEnv === "production";
  }

  get isDevelopment(): boolean {
    return this.nodeEnv === "development";
  }

  get jwtSecret(): string {
    return this.get<string>("jwt.secret");
  }

  get jwtExpiresIn(): string {
    return this.get<string>("jwt.expiresIn");
  }

  get jwtRefreshSecret(): string {
    return this.get<string>("jwt.refreshSecret");
  }

  get jwtRefreshExpiresIn(): string {
    return this.get<string>("jwt.refreshExpiresIn");
  }

  get redisUrl(): string | undefined {
    return this.config.get<string>("redis.url");
  }

  get redisHost(): string | undefined {
    return this.config.get<string>("redis.host");
  }

  get redisPort(): number | undefined {
    return this.config.get<number>("redis.port");
  }

  get redisUsername(): string | undefined {
    return this.config.get<string>("redis.username");
  }

  get redisPassword(): string | undefined {
    return this.config.get<string>("redis.password");
  }

  get databaseUrl(): string {
    return this.get<string>("db.url");
  }
}
