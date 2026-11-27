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
    this.logger.debug(
      `[Listener] User ${event.payload.email} created. Enqueuing welcome email.`,
    );

    // Follows Rule 3: decouple modules by emitting events.
    // Follows Rule 1: EmailService never sends directly, only enqueues.
    await this.emailService.enqueueEmail(event.payload.email, "WELCOME", {
      name: event.payload.name ?? "Valued Customer",
    });
  }
}
