import { GenericStatus, Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import {
  CreateGenericEntityInput,
  GenericEntityQuery,
  UpdateGenericEntityInput
} from "../schemas/genericEntitySchema";
import { getPagination } from "../utils/pagination";

const genericEntitySelect = {
  id: true,
  title: true,
  description: true,
  status: true,
  createdAt: true,
  updatedAt: true
} satisfies Prisma.GenericEntitySelect;

export type GenericEntityDto = Prisma.GenericEntityGetPayload<{
  select: typeof genericEntitySelect;
}>;

const sortableFields = new Set<keyof GenericEntityDto>([
  "title",
  "status",
  "createdAt",
  "updatedAt"
]);

const buildWhere = (query: GenericEntityQuery): Prisma.GenericEntityWhereInput => {
  const search = query.search?.trim();

  return {
    status: query.status,
    createdAt:
      query.startDate || query.endDate
        ? {
            gte: query.startDate,
            lte: query.endDate
          }
        : undefined,
    OR: search
      ? [
          { title: { contains: search, mode: "insensitive" } },
          { description: { contains: search, mode: "insensitive" } }
        ]
      : undefined
  };
};

const getOrderBy = (query: GenericEntityQuery): Prisma.GenericEntityOrderByWithRelationInput => {
  const sortBy = sortableFields.has(query.sortBy as keyof GenericEntityDto)
    ? query.sortBy
    : "createdAt";

  return { [sortBy]: query.sortOrder };
};

export const genericEntityRepository = {
  list: async (query: GenericEntityQuery) => {
    const pagination = getPagination(query);
    const where = buildWhere(query);

    const [data, total] = await prisma.$transaction([
      prisma.genericEntity.findMany({
        where,
        select: genericEntitySelect,
        skip: pagination.skip,
        take: pagination.take,
        orderBy: getOrderBy(query)
      }),
      prisma.genericEntity.count({ where })
    ]);

    return {
      data,
      page: pagination.page,
      limit: pagination.limit,
      total
    };
  },

  findById: (id: string) =>
    prisma.genericEntity.findUnique({
      where: { id },
      select: genericEntitySelect
    }),

  create: (data: CreateGenericEntityInput) =>
    prisma.genericEntity.create({
      data: {
        title: data.title,
        description: data.description ?? null,
        status: data.status ?? GenericStatus.ACTIVE
      },
      select: genericEntitySelect
    }),

  update: (id: string, data: UpdateGenericEntityInput) =>
    prisma.genericEntity.update({
      where: { id },
      data: {
        title: data.title,
        description: data.description,
        status: data.status
      },
      select: genericEntitySelect
    }),

  delete: (id: string) =>
    prisma.genericEntity.delete({
      where: { id },
      select: genericEntitySelect
    })
};
