import { Injectable } from "@nestjs/common";
import { Payment } from "@prisma/client";
import { PrismaService } from "../../../../infrastructure/database/prisma.service";
import { IPaymentRepository } from "../../domain/ports/payment.repository.port";
import { PaymentEntity } from "../../domain/entities/payment.entity";

@Injectable()
export class PaymentsWriteRepository implements Partial<IPaymentRepository> {
  constructor(private readonly prisma: PrismaService) {}

  async save(payment: Partial<PaymentEntity>): Promise<PaymentEntity> {
    const saved = await this.prisma.payment.create({
      data: {
        userId: payment.userId!,
        amount: payment.amount!,
        currency: payment.currency!,
        stripePaymentId: payment.stripePaymentId,
        status: payment.status!,
        metadata: payment.metadata || {},
      },
    });
    return this._mapToEntity(saved);
  }

  async update(
    id: string,
    data: Partial<PaymentEntity>,
  ): Promise<PaymentEntity> {
    const updated = await this.prisma.payment.update({
      where: { id },
      data: {
        status: data.status,
      },
    });
    return this._mapToEntity(updated);
  }

  async delete(id: string): Promise<void> {
    await this.prisma.payment.delete({ where: { id } });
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
