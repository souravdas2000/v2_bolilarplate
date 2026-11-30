import { Module, MiddlewareConsumer, NestModule } from "@nestjs/common";
import { EventEmitterModule } from "@nestjs/event-emitter";
import { ThrottlerModule } from "@nestjs/throttler";
import { ConfigModule } from "./config/config.module";
import { AppConfigService } from "./config/config.service";
import { PrismaModule } from "./infrastructure/database/prisma.module";
import { CacheModule } from "./infrastructure/cache/cache.module";
import { QueueModule } from "./infrastructure/queue/queue.module";
import { LoggerModule } from "./infrastructure/logger/logger.module";
import { EventsModule } from "./infrastructure/events/events.module";
import { EmailModule } from "./infrastructure/email/email.module";
import { StorageModule } from "./infrastructure/storage/storage.module";
import { NotificationsModule } from "./infrastructure/notifications/notifications.module";
import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { PaymentsModule } from "./modules/payments/payments.module";
import { WebhooksModule } from "./modules/webhooks/webhooks.module";
import { SchedulingModule } from "./modules/scheduling/scheduling.module";
import { HealthModule } from "./modules/health/health.module";
import { CorrelationIdMiddleware } from "./common/middleware/correlation-id.middleware";
import { RequestLoggerMiddleware } from "./common/middleware/request-logger.middleware";
import { I18nMessageService } from "./common/messages/i18n-message.service";

@Module({
  imports: [
    // Core Infrastructure
    ConfigModule,
    PrismaModule,
    CacheModule,
    LoggerModule,
    EventEmitterModule.forRoot({
      wildcard: true,
      delimiter: ".",
    }),
    EventsModule,
    ThrottlerModule.forRootAsync({
      useFactory: (config: AppConfigService) => [
        {
          ttl: config.get<number>("throttle.ttl"),
          limit: config.get<number>("throttle.limit"),
        },
      ],
      inject: [AppConfigService],
    }),

    // Infrastructure Integrations
    QueueModule,
    EmailModule,
    StorageModule,
    NotificationsModule,

    // Domain Modules
    AuthModule,
    UsersModule,
    PaymentsModule,
    WebhooksModule,
    SchedulingModule,
    HealthModule,
  ],
  providers: [I18nMessageService],
  exports: [I18nMessageService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(CorrelationIdMiddleware, RequestLoggerMiddleware)
      .forRoutes("*");
  }
}
