export class PaymentEntity {
  constructor(
    public readonly id: string,
    public readonly amount: number, // in cents
    public readonly currency: string,
    public readonly status: "PENDING" | "SUCCEEDED" | "FAILED" | "REFUNDED",
    public readonly userId: string,
    public readonly stripePaymentId: string | null,
    public readonly metadata: any | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date,
  ) {}
}
