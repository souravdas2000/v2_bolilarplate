import { Module } from "@nestjs/common";
import { BullModule } from "@nestjs/bullmq";
import { AppConfigService } from "../../config/config.service";
import { QUEUE_NAMES } from "../../common/constants/queue-names";
import { QueueService } from "./queue.service";

const queues = Object.values(QUEUE_NAMES).map((name) =>
  BullModule.registerQueue({ name }),
);

@Module({
  imports: [
    BullModule.forRootAsync({
      useFactory: (config: AppConfigService) => {
        const url = config.redisUrl;
        if (url) {
          return { connection: { url } };
        }

        return {
          connection: {
            host: config.redisHost,
            port: config.redisPort,
            username: config.redisUsername,
            password: config.redisPassword,
          },
        };
      },
      inject: [AppConfigService],
    }),
    ...queues,
  ],
  providers: [QueueService],
  exports: [BullModule, QueueService],
})
export class QueueModule {}
