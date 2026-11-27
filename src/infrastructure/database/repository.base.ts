import { PrismaService } from "./prisma.service";
import {
  buildPaginationMeta,
  buildSkipTake,
} from "../../common/utils/pagination.util";
import { PaginatedResult, PaginationQuery } from "../../types/pagination.types";

export abstract class RepositoryBase<Entity> {
  constructor(
    protected readonly prisma: PrismaService,
    // The Prisma delegate (e.g. prisma.user) is passed by subclasses
    protected readonly delegate: {
      findUnique: (args: { where: { id: string } }) => Promise<unknown | null>;
      findMany: (args: unknown) => Promise<unknown[]>;
      count: (args?: unknown) => Promise<number>;
      create: (args: unknown) => Promise<unknown>;
      update: (args: unknown) => Promise<unknown>;
      delete: (args: { where: { id: string } }) => Promise<unknown>;
    },
  ) {}

  async findById(id: string): Promise<Entity | null> {
    return this.delegate.findUnique({
      where: { id },
    }) as Promise<Entity | null>;
  }

  async save(data: unknown): Promise<Entity> {
    return this.delegate.create({ data }) as Promise<Entity>;
  }

  async update(id: string, data: unknown): Promise<Entity> {
    return this.delegate.update({ where: { id }, data }) as Promise<Entity>;
  }

  async delete(id: string): Promise<void> {
    await this.delegate.delete({ where: { id } });
  }

  async paginate(
    query: PaginationQuery,
    where: unknown = {},
  ): Promise<PaginatedResult<Entity>> {
    const { skip, take } = buildSkipTake(query);

    const [records, totalCount] = await Promise.all([
      this.delegate.findMany({
        where,
        skip,
        take,
        orderBy: { createdAt: "desc" },
      }),
      this.delegate.count({ where }),
    ]);

    return {
      data: records as Entity[],
      meta: buildPaginationMeta(totalCount, query),
    };
  }
}
