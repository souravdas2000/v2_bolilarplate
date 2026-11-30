import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../../../infrastructure/database/prisma.service";
import { v4 as uuidv4 } from "uuid";
import { AppException } from "../../../../common/exceptions/app.exception";
import { AppError } from "../../../../common/constants/error-codes";

@Injectable()
export class TokenService {
  constructor(private readonly prisma: PrismaService) {}

  async generateRefreshToken(
    userId: string,
  ): Promise<{ refreshToken: string; expiresAt: Date }> {
    const token = uuidv4();
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days

    await this.prisma.refreshToken.create({
      data: {
        token,
        userId,
        expiresAt,
      },
    });

    return { refreshToken: token, expiresAt };
  }

  async verifyRefreshToken(token: string): Promise<{ userId: string }> {
    const record = await this.prisma.refreshToken.findUnique({
      where: { token },
    });

    if (!record) throw new AppException(AppError.UNAUTHORIZED);
    if (record.revokedAt) throw new AppException(AppError.TOKEN_REVOKED);
    if (record.expiresAt < new Date())
      throw new AppException(AppError.TOKEN_EXPIRED);

    return { userId: record.userId };
  }

  async revokeAllForUser(userId: string): Promise<void> {
    await this.prisma.refreshToken.updateMany({
      where: { userId, revokedAt: null },
      data: { revokedAt: new Date() },
    });
  }
}
