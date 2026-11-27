import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/database/prisma.service";
import { ITokenRepository } from "../../domain/ports/token.repository.port";
import { RefreshToken } from "../../domain/entities/refresh-token.entity";

@Injectable()
export class TokenWriteRepository implements Partial<ITokenRepository> {
  constructor(private readonly prisma: PrismaService) {}

  async save(token: RefreshToken): Promise<void> {
    await this.prisma.refreshToken.upsert({
      where: { id: token.id },
      update: {
        token: token.token,
        expiresAt: token.expiresAt,
        revokedAt: token.isRevoked ? new Date() : null,
      },
      create: {
        id: token.id,
        token: token.token,
        userId: token.userId,
        expiresAt: token.expiresAt,
        revokedAt: token.isRevoked ? new Date() : null,
      },
    });
  }

  async revokeByUserId(userId: string): Promise<void> {
    await this.prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
