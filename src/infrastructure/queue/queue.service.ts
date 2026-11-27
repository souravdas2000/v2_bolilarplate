import { Injectable, Logger } from "@nestjs/common";
import { InjectQueue } from "@nestjs/bullmq";
import { Queue } from "bullmq";
import { QUEUE_NAMES, QueueName } from "../../common/constants/queue-names";

@Injectable()
export class QueueService {
  private readonly logger = new Logger(QueueService.name);
  private readonly queues: Map<string, Queue>;

  constructor(
    @InjectQueue(QUEUE_NAMES.EMAIL) private readonly emailQueue: Queue,
    @InjectQueue(QUEUE_NAMES.WEBHOOK) private readonly webhookQueue: Queue,
    @InjectQueue(QUEUE_NAMES.EXPORT) private readonly exportQueue: Queue,
    @InjectQueue(QUEUE_NAMES.NOTIFICATION) private readonly notifQueue: Queue,
  ) {
    this.queues = new Map([
      [QUEUE_NAMES.EMAIL, this.emailQueue],
      [QUEUE_NAMES.WEBHOOK, this.webhookQueue],
      [QUEUE_NAMES.EXPORT, this.exportQueue],
      [QUEUE_NAMES.NOTIFICATION, this.notifQueue],
    ]);
  }

  async enqueueJob<T>(
    queueName: QueueName,
    jobData: T,
    opts?: { delay?: number; attempts?: number },
  ): Promise<void> {
    const queue = this.queues.get(queueName);
    if (!queue) throw new Error(`Queue "${queueName}" not found`);

    await queue.add(queueName, jobData, {
      attempts: opts?.attempts ?? 3,
      delay: opts?.delay,
      backoff: { type: "exponential", delay: 1000 },
    });
    this.logger.debug(`Job enqueued → [${queueName}]`);
  }
}
