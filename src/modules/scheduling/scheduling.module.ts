import { Module, Global } from "@nestjs/common";
import { ScheduleModule } from "@nestjs/schedule";
import { CleanupExpiredTokensJob } from "./infrastructure/jobs/cleanup-expired-tokens.job";
import { JobLogService } from "./application/services/job-log.service";
import {
  JOB_LOG_READ_REPOSITORY,
  JOB_LOG_WRITE_REPOSITORY,
} from "./domain/ports/job-log.repository.port";
import { JobLogReadRepository } from "./infrastructure/repositories/job-log.read.repository";
import { JobLogWriteRepository } from "./infrastructure/repositories/job-log.write.repository";

@Global()
@Module({
  imports: [ScheduleModule.forRoot()],
  providers: [
    CleanupExpiredTokensJob,
    JobLogService,
    { provide: JOB_LOG_WRITE_REPOSITORY, useClass: JobLogWriteRepository },
    { provide: JOB_LOG_READ_REPOSITORY, useClass: JobLogReadRepository },
  ],
})
export class SchedulingModule {}
