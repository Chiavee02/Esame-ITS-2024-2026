import { Prisma, Role } from "@prisma/client";
import { prisma } from "../config/prisma";
import { CourseQuery, CreateCourseInput, UpdateCourseInput } from "../schemas/courseSchema";
import { getPagination } from "../utils/pagination";

export const courseInclude = {
  category: true,
  createdBy: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true
    }
  },
  _count: {
    select: {
      assignments: true
    }
  }
} satisfies Prisma.CourseInclude;

const buildWhere = (
  query: CourseQuery,
  user?: { id: string; role: Role }
): Prisma.CourseWhereInput => {
  const search = query.search?.trim();

  return {
    categoryId: query.categoryId,
    active: query.active,
    mandatory: query.mandatory,
    title: search ? { contains: search, mode: "insensitive" } : undefined,
    assignments:
      user?.role === Role.DIPENDENTE
        ? {
            some: {
              employeeId: user.id
            }
          }
        : undefined
  };
};

export const courseRepository = {
  list: async (query: CourseQuery, user?: { id: string; role: Role }) => {
    const pagination = getPagination(query);
    const where = buildWhere(query, user);

    const [data, total] = await prisma.$transaction([
      prisma.course.findMany({
        where,
        include: courseInclude,
        skip: pagination.skip,
        take: pagination.take,
        orderBy: { [query.sortBy]: query.sortOrder }
      }),
      prisma.course.count({ where })
    ]);

    return {
      data,
      page: pagination.page,
      limit: pagination.limit,
      total
    };
  },

  findById: (id: string) =>
    prisma.course.findUnique({
      where: { id },
      include: courseInclude
    }),

  employeeHasCourse: (courseId: string, employeeId: string) =>
    prisma.courseAssignment.count({
      where: { courseId, employeeId }
    }),

  create: (data: CreateCourseInput, createdById: string) =>
    prisma.course.create({
      data: {
        ...data,
        createdById
      },
      include: courseInclude
    }),

  update: (id: string, data: UpdateCourseInput) =>
    prisma.course.update({
      where: { id },
      data,
      include: courseInclude
    }),

  delete: (id: string) =>
    prisma.course.delete({
      where: { id },
      include: courseInclude
    }),

  countAssignments: (id: string) =>
    prisma.courseAssignment.count({
      where: { courseId: id }
    }),

  setActive: (id: string, active: boolean) =>
    prisma.course.update({
      where: { id },
      data: { active },
      include: courseInclude
    })
};
