export type JobLogStatus = "SUCCESS" | "FAILED" | "PENDING";

export class JobLog {
  constructor(
    public readonly jobName: string,
    public readonly message: string,
    public readonly status: JobLogStatus,
    public readonly occurredAt: Date = new Date(),
  ) {}
}
