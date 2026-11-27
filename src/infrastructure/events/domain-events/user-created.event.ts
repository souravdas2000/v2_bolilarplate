import { BaseEvent } from "../base.event";

export class UserCreatedEvent extends BaseEvent<{
  userId: string;
  email: string;
  name?: string;
}> {}
