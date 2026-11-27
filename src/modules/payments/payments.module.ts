import { Module } from "@nestjs/common";
import { PaymentsController } from "./presentation/controllers/payments.controller";
import { WebhookController } from "./presentation/controllers/webhook.controller";
import { PaymentsService } from "./application/services/payments.service";
import { StripeService } from "./infrastructure/stripe/stripe.service";
import { PaymentsWriteRepository } from "./infrastructure/repositories/payments.write.repository";
import { PaymentsReadRepository } from "./infrastructure/repositories/payments.read.repository";
import { PaymentSucceededListener } from "./application/listeners/payment-succeeded.listener";
import { EmailModule } from "../../infrastructure/email/email.module";

@Module({
  imports: [EmailModule],
  controllers: [PaymentsController, WebhookController],
  providers: [
    PaymentsService,
    StripeService,
    PaymentsWriteRepository,
    PaymentsReadRepository,
    PaymentSucceededListener,
  ],
  exports: [PaymentsService],
})
export class PaymentsModule {}
