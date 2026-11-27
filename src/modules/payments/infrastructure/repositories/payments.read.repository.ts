import { Injectable } from "@nestjs/common";
import { Payment } from "@prisma/client";
import { PrismaService } from "../../../../infrastructure/database/prisma.service";
import { IPaymentRepository } from "../../domain/ports/payment.repository.port";
import { PaymentEntity } from "../../domain/entities/payment.entity";

@Injectable()
export class PaymentsReadRepository implements Partial<IPaymentRepository> {
  constructor(private readonly prisma: PrismaService) {}

  async findById(id: string): Promise<PaymentEntity | null> {
    const payment = await this.prisma.payment.findUnique({ where: { id } });
    return payment ? this._mapToEntity(payment) : null;
  }

  async findByStripeId(stripeId: string): Promise<PaymentEntity | null> {
    const payment = await this.prisma.payment.findUnique({
      where: { stripePaymentId: stripeId },
    });
    return payment ? this._mapToEntity(payment) : null;
  }

  async listByUser(userId: string): Promise<PaymentEntity[]> {
    const payments = await this.prisma.payment.findMany({ where: { userId } });
    return payments.map((p) => this._mapToEntity(p));
  }

  private _mapToEntity(payment: Payment): PaymentEntity {
    return new PaymentEntity(
      payment.id,
      payment.amount,
      payment.currency,
      payment.status,
      payment.userId,
      payment.stripePaymentId,
      payment.metadata,
      payment.createdAt,
      payment.updatedAt,
    );
  }
}
