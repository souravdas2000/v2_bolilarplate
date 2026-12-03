import { Inject, Injectable, Logger } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import { Logger as PinoLogger } from "pino";
import { EVENT_NAMES } from "../../common/constants/event-names";
import { ActivityRecordedEvent } from "../events/domain-events/activity-recorded.event";
import { ACTIVITY_LOGGER } from "./activity-log.constants";

/**
 * Writes each ActivityRecordedEvent as one JSON line to the activity log file.
 * Fluent Bit tails that file and uploads it to S3 (see fluent-bit.conf).
 */
@Injectable()
export class ActivityLogListener {
  private readonly logger = new Logger(ActivityLogListener.name);

  constructor(@Inject(ACTIVITY_LOGGER) private readonly activity: PinoLogger) {}

  @OnEvent(EVENT_NAMES.ACTIVITY_RECORDED, { async: true })
  handle(event: ActivityRecordedEvent): void {
    try {
      this.activity.info(
        {
          activityId: event.eventId,
          occurredAt: event.occurredAt.toISOString(),
          ...event.payload,
        },
        event.payload.action,
      );
    } catch (err) {
      // The event emitter swallows listener errors; log with context instead.
      this.logger.error(
        { err, activityId: event.eventId, action: event.payload.action },
        "Failed to write activity log",
      );
    }
  }
}
