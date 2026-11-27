import { Injectable } from "@nestjs/common";
import { IPaymentGateway } from "../../domain/ports/payment-gateway.port";

@Injectable()
export class StripeService implements IPaymentGateway {
  constructor() {}

  async createPaymentIntent(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _amount: number,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _currency: string,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _metadata?: Record<string, unknown>,
  ): Promise<{ clientSecret: string; id: string }> {
    // Mock Stripe call
    return { id: "pi_test_123", clientSecret: "pi_test_secret_123" };
  }

  constructEventFromPayload(
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _signature: string,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    _payload: Buffer,
  ): { type: string; data: { object: { id: string } } } {
    // Mock Stripe constructEvent
    return {
      type: "payment_intent.succeeded",
      data: { object: { id: "pi_test_123" } },
    };
  }
}
