import { v4 as uuidv4 } from "uuid";

export abstract class BaseEvent<T = any> {
  public readonly eventId: string;
  public readonly occurredAt: Date;
  public readonly payload: T;

  constructor(payload: T) {
    this.eventId = uuidv4();
    this.occurredAt = new Date();
    this.payload = payload;
  }
}
