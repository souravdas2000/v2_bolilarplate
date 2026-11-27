import { Injectable } from "@nestjs/common";
import { QueueService } from "../../../infrastructure/queue/queue.service";
import { QUEUE_NAMES } from "../../../common/constants/queue-names";

@Injectable()
export class WebhookDeliveryService {
  constructor(private readonly queueService: QueueService) {}

  /**
   * Enqueues a webhook delivery job.
   * Follows Rule 4: Outbound webhooks live in their own module and retry system.
   */
  async enqueue(
    url: string,
    secret: string,
    payload: any,
    endpointId: string,
  ): Promise<void> {
    await this.queueService.enqueueJob(QUEUE_NAMES.WEBHOOK, {
      url,
      payload,
      secret,
      endpointId,
    });
  }
}
