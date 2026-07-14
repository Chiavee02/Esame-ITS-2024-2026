import { AssignmentStatus, Prisma, Role } from "@prisma/client";
import { prisma } from "../config/prisma";
import { AssignmentQuery, CreateAssignmentInput, UpdateAssignmentInput } from "../schemas/courseAssignmentSchema";
import { getPagination } from "../utils/pagination";

export const assignmentInclude = {
  course: {
    include: {
      category: true
    }
  },
  employee: {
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
  assignedBy: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true
    }
  }
} satisfies Prisma.CourseAssignmentInclude;

const getMonthRange = (month?: string) => {
  if (!month) {
    return undefined;
  }

  const start = new Date(`${month}-01T00:00:00.000Z`);
  const end = new Date(start);
  end.setUTCMonth(end.getUTCMonth() + 1);

  return { gte: start, lt: end };
};

const buildWhere = (
  query: AssignmentQuery,
  user: { id: string; role: Role }
): Prisma.CourseAssignmentWhereInput => {
  const search = query.search?.trim();

  return {
    status: query.status,
    courseId: query.courseId,
    employeeId: user.role === Role.DIPENDENTE ? user.id : query.employeeId,
    assignedAt:
      query.assignedFrom || query.assignedTo || query.month
        ? {
            ...(getMonthRange(query.month) ?? {}),
            gte: query.assignedFrom ?? getMonthRange(query.month)?.gte,
            lte: query.assignedTo,
            lt: getMonthRange(query.month)?.lt
          }
        : undefined,
    dueDate:
      query.dueFrom || query.dueTo
        ? {
            gte: query.dueFrom,
            lte: query.dueTo
          }
        : undefined,
    course: {
      categoryId: query.categoryId,
      title: search ? { contains: search, mode: "insensitive" } : undefined
    }
  };
};

export const courseAssignmentRepository = {
  refreshExpired: () =>
    prisma.courseAssignment.updateMany({
      where: {
        status: AssignmentStatus.ASSIGNED,
        dueDate: { lt: new Date() }
      },
      data: { status: AssignmentStatus.EXPIRED }
    }),

  list: async (query: AssignmentQuery, user: { id: string; role: Role }) => {
    const pagination = getPagination(query);
    const where = buildWhere(query, user);

    const [data, total] = await prisma.$transaction([
      prisma.courseAssignment.findMany({
        where,
        include: assignmentInclude,
        skip: pagination.skip,
        take: pagination.take,
        orderBy: { [query.sortBy]: query.sortOrder }
      }),
      prisma.courseAssignment.count({ where })
    ]);

    return {
      data,
      page: pagination.page,
      limit: pagination.limit,
      total
    };
  },

  findById: (id: string) =>
    prisma.courseAssignment.findUnique({
      where: { id },
      include: assignmentInclude
    }),

  findActiveDuplicate: (courseId: string, employeeId: string, excludeId?: string) =>
    prisma.courseAssignment.findFirst({
      where: {
        id: excludeId ? { not: excludeId } : undefined,
        courseId,
        employeeId,
        status: { in: [AssignmentStatus.ASSIGNED, AssignmentStatus.EXPIRED] }
      }
    }),

  create: (data: CreateAssignmentInput, assignedById: string) =>
    prisma.courseAssignment.create({
      data: {
        courseId: data.courseId,
        employeeId: data.employeeId,
        assignedById,
        assignedAt: data.assignedAt ?? new Date(),
        dueDate: data.dueDate
      },
      include: assignmentInclude
    }),

  update: (id: string, data: UpdateAssignmentInput) =>
    prisma.courseAssignment.update({
      where: { id },
      data: {
        courseId: data.courseId,
        employeeId: data.employeeId,
        assignedAt: data.assignedAt,
        dueDate: data.dueDate
      },
      include: assignmentInclude
    }),

  complete: (id: string, completedAt: Date) =>
    prisma.courseAssignment.update({
      where: { id },
      data: {
        status: AssignmentStatus.COMPLETED,
        completedAt
      },
      include: assignmentInclude
    }),

  cancel: (id: string, cancelledAt: Date) =>
    prisma.courseAssignment.update({
      where: { id },
      data: {
        status: AssignmentStatus.CANCELLED,
        cancelledAt
      },
      include: assignmentInclude
    })
};
