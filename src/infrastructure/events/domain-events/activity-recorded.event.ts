import { BaseEvent } from "../base.event";
import { ActivityRecord } from "../../activity-log/activity-log.types";

/** Emitted for every auditable action; `eventId` doubles as the activity ID. */
export class ActivityRecordedEvent extends BaseEvent<ActivityRecord> {}
