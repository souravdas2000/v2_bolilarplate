import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { QUEUE_NAMES } from "../../../common/constants/queue-names";

export interface NotificationJobData {
  userId: string;
  channel: "push" | "sms" | "in_app";
  title: string;
  body: string;
  data?: Record<string, unknown>;
}

@Processor(QUEUE_NAMES.NOTIFICATION)
export class NotificationProcessor extends WorkerHost {
  private readonly logger = new Logger(NotificationProcessor.name);

  async process(job: Job<NotificationJobData>): Promise<void> {
    const { userId, channel, title } = job.data;
    this.logger.log(
      `Processing notification job [${job.id}] → user:${userId} via ${channel}: "${title}"`,
    );
    // TODO: implement per-channel dispatch (FCM/APNs, Twilio, WebSocket)
  }
}
