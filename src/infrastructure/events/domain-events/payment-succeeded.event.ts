import { BaseEvent } from "../base.event";

export class PaymentSucceededEvent extends BaseEvent<{
  userId: string;
  paymentId: string;
}> {}
