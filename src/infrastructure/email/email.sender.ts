import { Injectable, Logger } from "@nestjs/common";

@Injectable()
export class EmailSender {
  private readonly logger = new Logger(EmailSender.name);

  constructor() {}

  /**
   * Actual implementation of sending email (e.g. via Resend or SES).
   * This is only called by the EmailProcessor.
   */
  async send(
    to: string,
    template: string,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _data: Record<string, unknown>,
  ): Promise<void> {
    this.logger.log(
      `Simulating email send to ${to} using template ${template}`,
    );
    // Implementation for Resend, SES, etc. would go here
    // if (this.config.get('email.resendApiKey')) { ... }
  }
}
