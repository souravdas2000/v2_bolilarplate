import { Injectable } from "@nestjs/common";
import { QueueService } from "../queue/queue.service";
import { QUEUE_NAMES } from "../../common/constants/queue-names";

@Injectable()
export class EmailService {
  constructor(private readonly queueService: QueueService) {}

  /**
   * Enqueues an email job. Never sends directly from the request cycle.
   */
  async enqueueEmail(
    to: string,
    template: string,
    data: Record<string, unknown>,
  ): Promise<void> {
    await this.queueService.enqueueJob(QUEUE_NAMES.EMAIL, {
      to,
      template,
      data,
    });
  }
}
