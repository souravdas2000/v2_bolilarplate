export class Money {
  private constructor(
    private readonly amountInCents: number,
    private readonly currency: string,
  ) {}

  static create(amount: number, currency: string = "usd"): Money {
    if (amount <= 0) {
      throw new Error("Amount must be strictly positive.");
    }
    return new Money(amount, currency.toLowerCase());
  }

  getAmount(): number {
    return this.amountInCents;
  }

  getCurrency(): string {
    return this.currency;
  }
}
