import { Injectable, Logger } from "@nestjs/common";
import { EVENT_NAMES } from "../../common/constants/event-names";
import { RequestContext } from "../../common/context/request-context";
import { EventBus } from "../events/event-bus.service";
import { ActivityRecordedEvent } from "../events/domain-events/activity-recorded.event";
import { ActivityActor, RecordActivityInput } from "./activity-log.types";

/**
 * The single entry point every service uses to record an activity.
 *
 *   this.activityLog.record({
 *     action: ACTIVITY_ACTIONS.USER_UPDATED,
 *     resource: { type: ACTIVITY_RESOURCES.USER, id },
 *   });
 *
 * It only emits ACTIVITY_RECORDED; ActivityLogListener writes the line, so
 * services never wait on log I/O. Recording never throws: a logging problem
 * must not fail the business action.
 */
@Injectable()
export class ActivityLogService {
  private readonly logger = new Logger(ActivityLogService.name);

  constructor(private readonly events: EventBus) {}

  record(input: RecordActivityInput): void {
    try {
      const ctx = RequestContext.get();
      this.events.emit(
        EVENT_NAMES.ACTIVITY_RECORDED,
        new ActivityRecordedEvent({
          action: input.action,
          outcome: input.outcome ?? "success",
          actor: input.actor ?? this.actorFromContext(),
          resource: input.resource,
          reason: input.reason,
          metadata: input.metadata,
          correlationId: ctx?.correlationId,
          ip: ctx?.ip,
          userAgent: ctx?.userAgent,
        }),
      );
    } catch (err) {
      this.logger.error(
        { err, action: input.action },
        "Failed to record activity",
      );
    }
  }

  private actorFromContext(): ActivityActor {
    const ctx = RequestContext.get();
    if (!ctx) return { type: "system" };
    if (!ctx.actor) return { type: "anonymous" };
    return { type: "user", id: ctx.actor.id, role: ctx.actor.role };
  }
}
