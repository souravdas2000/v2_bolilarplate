import { Global, Module } from "@nestjs/common";
import { hostname } from "os";
import { Logger, destination, pino, stdTimeFunctions } from "pino";
import { AppConfigService } from "../../config/config.service";
import { LOG_REDACT_PATHS } from "../logger/logger.constants";
import { ACTIVITY_LOGGER } from "./activity-log.constants";
import { ActivityLogListener } from "./activity-log.listener";
import { ActivityLogService } from "./activity-log.service";

/**
 * A pino instance separate from the app logger, because activity records:
 *  - go to their own file (ACTIVITY_LOG_FILE), which Fluent Bit ships to S3,
 *    while app.log errors go to CloudWatch;
 *  - must be written regardless of LOG_LEVEL (an audit trail is not debug output).
 * Without ACTIVITY_LOG_FILE the lines go to stdout (local development).
 */
function createActivityLogger(config: AppConfigService): Logger {
  const file = config.get<string>("activityLog.file");
  return pino(
    {
      level: "info",
      base: {
        logType: "activity",
        service: config.get<string>("app.name"),
        env: config.get<string>("app.env"),
        version: config.get<string>("app.version"),
        host: hostname(),
      },
      messageKey: "message",
      timestamp: stdTimeFunctions.isoTime,
      formatters: { level: (label: string) => ({ level: label }) },
      redact: { paths: LOG_REDACT_PATHS, censor: "[REDACTED]" },
    },
    // sync: an audit line must not be lost if the process exits right after.
    file
      ? destination({ dest: file, mkdir: true, sync: true })
      : destination(1),
  );
}

@Global()
@Module({
  providers: [
    {
      provide: ACTIVITY_LOGGER,
      useFactory: createActivityLogger,
      inject: [AppConfigService],
    },
    ActivityLogService,
    ActivityLogListener,
  ],
  exports: [ActivityLogService],
})
export class ActivityLogModule {}
