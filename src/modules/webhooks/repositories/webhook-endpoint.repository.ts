import { Injectable } from "@nestjs/common";
import { WebhookEndpoint } from "@prisma/client";
import { PrismaService } from "../../../infrastructure/database/prisma.service";
import { RepositoryBase } from "../../../infrastructure/database/repository.base";

@Injectable()
export class WebhookEndpointRepository extends RepositoryBase<WebhookEndpoint> {
  constructor(prisma: PrismaService) {
    super(prisma, prisma.webhookEndpoint as any);
  }

  async findActiveByEvent(
    userId: string,
    event: string,
  ): Promise<WebhookEndpoint[]> {
    return this.prisma.webhookEndpoint.findMany({
      where: {
        userId,
        isActive: true,
        events: { has: event },
      },
    });
  }
}
