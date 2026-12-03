import { ActivityAction, ActivityResourceType } from "./activity-log.constants";

export type ActivityOutcome = "success" | "failure";

export interface ActivityActor {
  /** user = authenticated user, anonymous = unauthenticated request, system = job/worker. */
  type: "user" | "anonymous" | "system";
  id?: string;
  role?: string;
}

export interface ActivityResource {
  type: ActivityResourceType;
  id?: string;
}

/** What a service passes to ActivityLogService.record(). */
export interface RecordActivityInput {
  action: ActivityAction;
  resource?: ActivityResource;
  /** Defaults to "success". */
  outcome?: ActivityOutcome;
  /** Overrides the actor taken from the request (e.g. login, where the user is only now known). */
  actor?: ActivityActor;
  /** Why a failure happened (an error code, never a stack trace). */
  reason?: string;
  /** Extra non-sensitive context. Never put passwords, tokens or full PII here. */
  metadata?: Record<string, unknown>;
}

/** One line of the activity log, the schema stored in S3. */
export interface ActivityRecord {
  action: ActivityAction;
  outcome: ActivityOutcome;
  actor: ActivityActor;
  resource?: ActivityResource;
  reason?: string;
  metadata?: Record<string, unknown>;
  correlationId?: string;
  ip?: string;
  userAgent?: string;
}
