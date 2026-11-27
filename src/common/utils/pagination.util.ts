import { PaginationMeta, PaginationQuery } from "../../types/pagination.types";

export function buildPaginationMeta(
  totalCount: number,
  query: PaginationQuery,
): PaginationMeta {
  const { page = 1, limit = 20 } = query;
  return {
    total: totalCount,
    page,
    limit,
    totalPages: Math.ceil(totalCount / limit),
    hasNextPage: page < Math.ceil(totalCount / limit),
    hasPreviousPage: page > 1,
  };
}

export function buildSkipTake(query: PaginationQuery): {
  skip: number;
  take: number;
} {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(100, Math.max(1, query.limit ?? 20));
  return { skip: (page - 1) * limit, take: limit };
}
