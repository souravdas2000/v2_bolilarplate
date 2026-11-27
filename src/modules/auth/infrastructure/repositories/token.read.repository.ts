import { Injectable } from "@nestjs/common";
import { RefreshToken as PrismaRefreshToken } from "@prisma/client";
import { PrismaService } from "../../../../infrastructure/database/prisma.service";
import { ITokenRepository } from "../../domain/ports/token.repository.port";
import { RefreshToken } from "../../domain/entities/refresh-token.entity";

@Injectable()
export class TokenReadRepository implements Partial<ITokenRepository> {
  constructor(private readonly prisma: PrismaService) {}

  async findByToken(token: string): Promise<RefreshToken | null> {
    const result: PrismaRefreshToken | null =
      await this.prisma.refreshToken.findUnique({
        where: { token },
      });

    if (!result) return null;

    return new RefreshToken(
      result.id,
      result.token,
      result.userId,
      result.expiresAt,
      result.revokedAt !== null,
    );
  }
}
