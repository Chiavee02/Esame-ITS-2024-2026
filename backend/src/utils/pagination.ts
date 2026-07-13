import { PaginationMeta } from "../types/api";

export type PaginationInput = {
  page?: number;
  limit?: number;
};

export type PaginationOptions = {
  page: number;
  limit: number;
  skip: number;
  take: number;
};

export const getPagination = ({ page = 1, limit = 10 }: PaginationInput): PaginationOptions => {
  const safePage = Math.max(1, page);
  const safeLimit = Math.min(Math.max(1, limit), 100);

  return {
    page: safePage,
    limit: safeLimit,
    skip: (safePage - 1) * safeLimit,
    take: safeLimit
  };
};

export const getPaginationMeta = (page: number, limit: number, total: number): PaginationMeta => ({
  page,
  limit,
  total,
  totalPages: Math.max(1, Math.ceil(total / limit))
});
