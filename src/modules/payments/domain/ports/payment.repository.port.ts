import { PaymentEntity } from "../entities/payment.entity";

export interface IPaymentRepository {
  findById(id: string): Promise<PaymentEntity | null>;
  findByStripeId(stripeId: string): Promise<PaymentEntity | null>;
  save(payment: Partial<PaymentEntity>): Promise<PaymentEntity>;
  update(id: string, data: Partial<PaymentEntity>): Promise<PaymentEntity>;
  delete(id: string): Promise<void>;
}
