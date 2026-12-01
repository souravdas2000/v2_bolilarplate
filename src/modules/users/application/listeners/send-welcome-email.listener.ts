import { Injectable, Logger } from "@nestjs/common";
import { OnEvent } from "@nestjs/event-emitter";
import { UserCreatedEvent } from "../../../../infrastructure/events/domain-events/user-created.event";
import { EVENT_NAMES } from "../../../../common/constants/event-names";
import { EmailService } from "../../../../infrastructure/email/email.service";

@Injectable()
export class WelcomeEmailListener {
  private readonly logger = new Logger(WelcomeEmailListener.name);

  constructor(private readonly emailService: EmailService) {}

  @OnEvent(EVENT_NAMES.USER_CREATED)
  async handleUserCreatedEvent(event: UserCreatedEvent): Promise<void> {
    const { userId, email, name } = event.payload;
    this.logger.debug({ userId }, "Enqueuing welcome email");

    // Event listeners run outside the HTTP exception filters, and the event
    // emitter catches listener errors itself (logging only message + stack,
    // with no business context). Log here so the error carries the userId.
    try {
      // Follows Rule 1: EmailService never sends directly, only enqueues.
      await this.emailService.enqueueEmail(email, "WELCOME", {
        name: name ?? "Valued Customer",
      });
    } catch (err) {
      this.logger.error({ err, userId }, "Failed to enqueue welcome email");
    }
  }
}
