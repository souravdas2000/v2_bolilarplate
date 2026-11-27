export const QUEUE_NAMES = {
  EMAIL: "email-queue",
  WEBHOOK: "webhook-queue",
  EXPORT: "export-queue",
  NOTIFICATION: "notification-queue",
} as const;

export type QueueName = (typeof QUEUE_NAMES)[keyof typeof QUEUE_NAMES];
