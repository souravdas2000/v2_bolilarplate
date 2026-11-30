import { Injectable } from "@nestjs/common";
import { StripeService } from "../../infrastructure/stripe/stripe.service";
import { PaymentsWriteRepository } from "../../infrastructure/repositories/payments.write.repository";
import { PaymentsReadRepository } from "../../infrastructure/repositories/payments.read.repository";
import { EventBus } from "../../../../infrastructure/events/event-bus.service";
import { EVENT_NAMES } from "../../../../common/constants/event-names";
import { PaymentSucceededEvent } from "../../../../infrastructure/events/domain-events/payment-succeeded.event";
import { CreatePaymentIntentDto } from "../dto/create-payment-intent.dto";
import { Money } from "../../domain/value-objects/money.value-object";
import { PaymentResponseDto } from "../dto/payment-response.dto";
import { PaymentEntity } from "../../domain/entities/payment.entity";
import { AppException } from "../../../../common/exceptions/app.exception";
import { AppError } from "../../../../common/constants/error-codes";

@Injectable()
export class PaymentsService {
  constructor(
    private readonly stripe: StripeService,
    private readonly writeRepo: PaymentsWriteRepository,
    private readonly readRepo: PaymentsReadRepository,
    private readonly events: EventBus,
  ) {}

  async createIntent(
    userId: string,
    dto: CreatePaymentIntentDto,
  ): Promise<PaymentResponseDto> {
    const money = Money.create(dto.amount, dto.currency);

    const stripeIntent = await this.stripe
      .createPaymentIntent(money.getAmount(), money.getCurrency())
      .catch(() => {
        throw new AppException(
          AppError.PAYMENT_FAILED,
          "Stripe payment intent creation failed",
        );
      });

    const payment = await this.writeRepo.save({
      userId,
      amount: money.getAmount(),
      currency: money.getCurrency(),
      stripePaymentId: stripeIntent.id,
      status: "PENDING",
    });

    return {
      clientSecret: stripeIntent.clientSecret,
      paymentId: payment.id,
    };
  }

  async findById(paymentId: string): Promise<PaymentEntity> {
    const payment = await this.readRepo.findById(paymentId);
    if (!payment) throw new AppException(AppError.PAYMENT_NOT_FOUND);
    return payment;
  }

  async confirm(stripeId: string): Promise<void> {
    const payment = await this.readRepo.findByStripeId(stripeId);
    if (!payment) throw new AppException(AppError.PAYMENT_NOT_FOUND);

    if (payment.status === "SUCCEEDED") {
      throw new AppException(AppError.DUPLICATE_PAYMENT);
    }

    await this.writeRepo.update(payment.id, { status: "SUCCEEDED" });

    this.events.emit(
      EVENT_NAMES.PAYMENT_SUCCEEDED,
      new PaymentSucceededEvent({
        userId: payment.userId,
        paymentId: payment.id,
      }),
    );
  }

  async listByUser(userId: string): Promise<PaymentEntity[]> {
    return this.readRepo.listByUser(userId);
  }
}
