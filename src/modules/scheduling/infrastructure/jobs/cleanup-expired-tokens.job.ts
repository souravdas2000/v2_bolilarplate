import { Injectable, Logger } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { PrismaService } from "../../../../infrastructure/database/prisma.service";
import { JobLogService } from "../../application/services/job-log.service";

@Injectable()
export class CleanupExpiredTokensJob {
  private readonly logger = new Logger(CleanupExpiredTokensJob.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly logs: JobLogService,
  ) {}

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async execute(): Promise<void> {
    this.logger.log("Starting CleanupExpiredTokensJob...");

    try {
      const { count } = await (this.prisma as any).refreshToken.deleteMany({
        where: {
          OR: [{ expiresAt: { lt: new Date() } }, { revokedAt: { not: null } }],
        },
      });

      await this.logs.log(
        "CleanupExpiredTokensJob",
        `Removed ${count} tokens`,
        "SUCCESS",
      );
      this.logger.log(
        `CleanupExpiredTokensJob finished. Removed ${count} tokens.`,
      );
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : String(error);
      await this.logs.log("CleanupExpiredTokensJob", message, "FAILED");
      this.logger.error(`CleanupExpiredTokensJob failed: ${message}`);
    }
  }
}
