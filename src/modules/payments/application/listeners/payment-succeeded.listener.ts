import { Injectable, Logger } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import { EVENT_NAMES } from "../../../../common/constants/event-names";
import { EmailService } from "../../../../infrastructure/email/email.service";
import { BaseEvent } from "../../../../infrastructure/events/base.event";

@Injectable()
export class PaymentSucceededListener {
  private readonly logger = new Logger(PaymentSucceededListener.name);

  constructor(private readonly emailService: EmailService) {}

  @OnEvent(EVENT_NAMES.PAYMENT_SUCCEEDED)
  async handlePaymentSucceeded(event: BaseEvent): Promise<void> {
    this.logger.debug(
      `[Listener] Payment succeeded for user ${event.payload.userId}. Enqueuing receipt.`,
    );

    await this.emailService.enqueueEmail(
      "customer@example.com", // In real app, fetch from user
      "PAYMENT_RECEIPT",
      { paymentId: event.payload.paymentId },
    );
  }
}
