import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { QUEUE_NAMES } from "../../../common/constants/queue-names";
import { AppException } from "../../../common/exceptions/app.exception";
import { AppError } from "../../../common/constants/error-codes";

export interface WebhookJobData {
  url: string;
  payload: Record<string, unknown>;
  secret: string;
  endpointId: string;
}

@Processor(QUEUE_NAMES.WEBHOOK)
export class WebhookProcessor extends WorkerHost {
  private readonly logger = new Logger(WebhookProcessor.name);

  async process(job: Job<WebhookJobData>): Promise<void> {
    const { url, payload, endpointId } = job.data;
    this.logger.log(
      `Delivering webhook [${job.id}] → endpoint:${endpointId} (${url})`,
    );

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new AppException(
        AppError.WEBHOOK_DELIVERY_FAILED,
        `Webhook delivery failed: ${response.status} ${response.statusText}`,
      );
    }

    this.logger.log(`Webhook delivered → ${url} [${response.status}]`);
  }
}
