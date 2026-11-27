export interface IPaymentGateway {
  createPaymentIntent(
    amount: number,
    currency: string,
    metadata?: any,
  ): Promise<{ clientSecret: string; id: string }>;
  constructEventFromPayload(signature: string, payload: Buffer): any;
}
