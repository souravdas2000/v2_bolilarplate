import { Module } from "@nestjs/common";
import { WebhooksController } from "./controllers/webhooks.controller";
import { WebhooksService } from "./services/webhooks.service";
import { WebhookDeliveryService } from "./services/webhook-delivery.service";
import { WebhookEndpointRepository } from "./repositories/webhook-endpoint.repository";
import { QueueModule } from "../../infrastructure/queue/queue.module";
import { WebhookProcessor } from "../../infrastructure/queue/workers/webhook.processor";

@Module({
  imports: [QueueModule],
  controllers: [WebhooksController],
  providers: [
    WebhooksService,
    WebhookDeliveryService,
    WebhookEndpointRepository,
    WebhookProcessor,
  ],
  exports: [WebhooksService],
})
export class WebhooksModule {}
