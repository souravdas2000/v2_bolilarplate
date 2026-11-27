import { JobLog } from "../entities/job-log.entity";

export const JOB_LOG_WRITE_REPOSITORY = "JOB_LOG_WRITE_REPOSITORY";
export const JOB_LOG_READ_REPOSITORY = "JOB_LOG_READ_REPOSITORY";

export interface JobLogWriteRepositoryPort {
  create(entry: JobLog): Promise<void>;
}

export interface JobLogReadRepositoryPort {
  // Reserved for future queries (e.g., recent runs, failures, stats)
  // eslint-disable-next-line @typescript-eslint/no-empty-interface
}
