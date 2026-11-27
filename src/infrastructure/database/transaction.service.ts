import { Injectable } from "@nestjs/common";
import { PrismaService } from "./prisma.service";

@Injectable()
export class TransactionService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Wraps multiple Prisma operations in a single transaction.
   * If any operation throws, all changes are rolled back.
   */
  async run<T>(fn: (tx: PrismaService) => Promise<T>): Promise<T> {
    return this.prisma.$transaction(async (tx) =>
      fn(tx as unknown as PrismaService),
    );
  }
}
