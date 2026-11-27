import { Injectable, Logger } from "@nestjs/common";
import { JobLog } from "../../domain/entities/job-log.entity";
import { JobLogWriteRepositoryPort } from "../../domain/ports/job-log.repository.port";

@Injectable()
export class JobLogWriteRepository implements JobLogWriteRepositoryPort {
  private readonly logger = new Logger(JobLogWriteRepository.name);

  async create(entry: JobLog): Promise<void> {
    // This template repo doesn’t currently ship a job_logs table; keep the port
    // and infrastructure in place so adding persistence later is a small change.
    this.logger.debug(
      `Persist skipped: ${entry.jobName} ${entry.status} ${entry.message}`,
    );
  }
}
