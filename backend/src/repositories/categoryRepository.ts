import { prisma } from "../config/prisma";

export const categoryRepository = {
  listActive: () =>
    prisma.category.findMany({
      where: { active: true },
      orderBy: { name: "asc" }
    }),

  findById: (id: string) =>
    prisma.category.findUnique({
      where: { id }
    })
};
