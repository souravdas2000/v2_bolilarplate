import { Injectable } from "@nestjs/common";
import { WebhookEndpointRepository } from "../repositories/webhook-endpoint.repository";
import { WebhookDeliveryService } from "./webhook-delivery.service";
import { AppException } from "../../../common/exceptions/app.exception";
import { AppError } from "../../../common/constants/error-codes";

@Injectable()
export class WebhooksService {
  constructor(
    private readonly repository: WebhookEndpointRepository,
    private readonly delivery: WebhookDeliveryService,
  ) {}

  async triggerEvent(
    userId: string,
    eventName: string,
    payload: Record<string, unknown>,
  ): Promise<void> {
    const endpoints = await this.repository.findActiveByEvent(
      userId,
      eventName,
    );

    for (const endpoint of endpoints) {
      await this.delivery
        .enqueue(
          endpoint.url as string,
          endpoint.secret as string,
          payload,
          endpoint.id as string,
        )
        .catch(() => {
          throw new AppException(
            AppError.WEBHOOK_DELIVERY_FAILED,
            `Failed to enqueue delivery for endpoint ${endpoint.id}`,
          );
        });
    }
  }

  async findById(id: string): Promise<unknown> {
    const endpoint = await this.repository.findById(id);
    if (!endpoint) throw new AppException(AppError.WEBHOOK_NOT_FOUND);
    return endpoint;
  }

  async register(
    userId: string,
    dto: Record<string, unknown>,
  ): Promise<unknown> {
    return this.repository.save({ ...dto, userId });
  }
}
