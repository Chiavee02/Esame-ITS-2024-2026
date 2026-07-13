import { Prisma, Role } from "@prisma/client";
import { prisma } from "../config/prisma";
import { getPagination } from "../utils/pagination";
import { UserListQuery } from "../schemas/userSchema";

export const safeUserSelect = {
  id: true,
  firstName: true,
  lastName: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true
} satisfies Prisma.UserSelect;

export type SafeUser = Prisma.UserGetPayload<{ select: typeof safeUserSelect }>;

type CreateUserData = {
  firstName: string;
  lastName: string;
  email: string;
  passwordHash: string;
  role: Role;
};

const buildUserWhere = (query: UserListQuery): Prisma.UserWhereInput => {
  const search = query.search?.trim();

  return {
    role: query.role,
    OR: search
      ? [
          { firstName: { contains: search, mode: "insensitive" } },
          { lastName: { contains: search, mode: "insensitive" } },
          { email: { contains: search, mode: "insensitive" } }
        ]
      : undefined
  };
};

export const userRepository = {
  findByEmail: (email: string) =>
    prisma.user.findUnique({
      where: { email: email.toLowerCase() }
    }),

  findById: (id: string) =>
    prisma.user.findUnique({
      where: { id },
      select: safeUserSelect
    }),

  create: (data: CreateUserData) =>
    prisma.user.create({
      data: {
        ...data,
        email: data.email.toLowerCase()
      },
      select: safeUserSelect
    }),

  list: async (query: UserListQuery) => {
    const pagination = getPagination(query);
    const where = buildUserWhere(query);

    const [data, total] = await prisma.$transaction([
      prisma.user.findMany({
        where,
        select: safeUserSelect,
        skip: pagination.skip,
        take: pagination.take,
        orderBy: { createdAt: query.sortOrder }
      }),
      prisma.user.count({ where })
    ]);

    return {
      data,
      page: pagination.page,
      limit: pagination.limit,
      total
    };
  },

  countByRole: (role: Role) => prisma.user.count({ where: { role } })
};
