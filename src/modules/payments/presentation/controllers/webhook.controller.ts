import {
  Controller,
  Post,
  Body,
  Headers,
  BadRequestException,
} from "@nestjs/common";
import { ApiTags, ApiOperation } from "@nestjs/swagger";
import { PaymentsService } from "../../application/services/payments.service";
import { StripeService } from "../../infrastructure/stripe/stripe.service";
import { SkipAuth } from "../../../../common/decorators/skip-auth.decorator";

@ApiTags("Payments Webhook")
@Controller({ version: "1", path: "payments/webhook" })
export class WebhookController {
  constructor(
    private readonly stripe: StripeService,
    private readonly payments: PaymentsService,
  ) {}

  @SkipAuth()
  @Post()
  @ApiOperation({ summary: "Stripe Webhook Endpoint" })
  async handle(
    @Body() body: Buffer,
    @Headers("stripe-signature") signature: string,
  ) {
    if (!signature) throw new BadRequestException("Missing signature");

    const event = this.stripe.constructEventFromPayload(signature, body);

    if (event.type === "payment_intent.succeeded") {
      await this.payments.confirm(event.data.object.id);
    }

    return { received: true };
  }
}
