import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { QUEUE_NAMES } from "../../../common/constants/queue-names";
import { EmailSender } from "../../email/email.sender";

export interface EmailJobData {
  to: string;
  template: string;
  data: Record<string, unknown>;
}

@Processor(QUEUE_NAMES.EMAIL)
export class EmailProcessor extends WorkerHost {
  private readonly logger = new Logger(EmailProcessor.name);

  constructor(private readonly emailSender: EmailSender) {
    super();
  }

  async process(job: Job<EmailJobData>): Promise<void> {
    const { to, template, data } = job.data;
    this.logger.log(`Processing email job [${job.id}] → ${to} (${template})`);
    await this.emailSender.send(to, template, data);
    this.logger.log(`Email sent → ${to}`);
  }
}
