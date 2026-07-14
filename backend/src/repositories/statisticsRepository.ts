import { AssignmentStatus, Prisma, Role } from "@prisma/client";
import { prisma } from "../config/prisma";
import { AcademyStatisticsQuery } from "../schemas/statisticsSchema";

const getDateWhere = (query: AcademyStatisticsQuery): Prisma.DateTimeFilter | undefined => {
  if (query.month) {
    const start = new Date(`${query.month}-01T00:00:00.000Z`);
    const end = new Date(start);
    end.setUTCMonth(end.getUTCMonth() + 1);
    return { gte: start, lt: end };
  }

  if (query.from || query.to) {
    return {
      gte: query.from,
      lte: query.to
    };
  }

  return undefined;
};

const getAssignmentWhere = (
  query: AcademyStatisticsQuery,
  status?: AssignmentStatus
): Prisma.CourseAssignmentWhereInput => ({
  employeeId: query.employeeId,
  assignedAt: getDateWhere(query),
  status: status ?? { not: AssignmentStatus.CANCELLED },
  ...(query.categoryId
    ? {
        course: {
          categoryId: query.categoryId
        }
      }
    : {})
});

export const statisticsRepository = {
  summary: async (query: AcademyStatisticsQuery) => {
    const [employees, activeCourses, totalAssignments, completedAssignments, expiredAssignments] =
      await prisma.$transaction([
        prisma.user.count({ where: { role: Role.DIPENDENTE, id: query.employeeId } }),
        prisma.course.count({ where: { active: true, categoryId: query.categoryId } }),
        prisma.courseAssignment.count({ where: getAssignmentWhere(query) }),
        prisma.courseAssignment.count({ where: getAssignmentWhere(query, AssignmentStatus.COMPLETED) }),
        prisma.courseAssignment.count({ where: getAssignmentWhere(query, AssignmentStatus.EXPIRED) })
      ]);

    return {
      employees,
      activeCourses,
      totalAssignments,
      completedAssignments,
      expiredAssignments
    };
  },

  assignmentRows: (query: AcademyStatisticsQuery) =>
    prisma.courseAssignment.findMany({
      where: getAssignmentWhere(query),
      include: {
        course: {
          include: {
            category: true
          }
        }
      }
    })
};
