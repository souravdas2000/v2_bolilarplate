import { Inject, Injectable, Logger } from "@nestjs/common";
import {
  JOB_LOG_WRITE_REPOSITORY,
  JobLogWriteRepositoryPort,
} from "../../domain/ports/job-log.repository.port";
import { JobLog, JobLogStatus } from "../../domain/entities/job-log.entity";

@Injectable()
export class JobLogService {
  private readonly logger = new Logger(JobLogService.name);

  constructor(
    @Inject(JOB_LOG_WRITE_REPOSITORY)
    private readonly writeRepo: JobLogWriteRepositoryPort,
  ) {}

  async log(
    jobName: string,
    message: string,
    status: JobLogStatus,
  ): Promise<void> {
    this.logger.debug(`[JobLog] ${jobName} status:${status} — ${message}`);
    await this.writeRepo.create(new JobLog(jobName, message, status));
  }
}
