import { Processor, WorkerHost } from "@nestjs/bullmq";
import { Logger } from "@nestjs/common";
import { Job } from "bullmq";
import { QUEUE_NAMES } from "../../../common/constants/queue-names";

export interface ExportJobData {
  userId: string;
  format: "csv" | "pdf";
  resource: string;
  filters: Record<string, unknown>;
}

@Processor(QUEUE_NAMES.EXPORT)
export class ExportProcessor extends WorkerHost {
  private readonly logger = new Logger(ExportProcessor.name);

  async process(job: Job<ExportJobData>): Promise<void> {
    const { userId, format, resource } = job.data;
    this.logger.log(
      `Processing export job [${job.id}] → user:${userId} ${format.toUpperCase()} of ${resource}`,
    );
    // TODO: implement CSV/PDF generation logic
  }
}
