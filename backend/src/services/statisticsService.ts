import { courseAssignmentService } from "./courseAssignmentService";
import { statisticsRepository } from "../repositories/statisticsRepository";
import { AcademyStatisticsQuery } from "../schemas/statisticsSchema";

const getMonth = (date: Date) => date.toISOString().slice(0, 7);

export const statisticsService = {
  academy: async (query: AcademyStatisticsQuery) => {
    await courseAssignmentService.refreshExpired();
    const [summary, rows] = await Promise.all([
      statisticsRepository.summary(query),
      statisticsRepository.assignmentRows(query)
    ]);

    const grouped = new Map<
      string,
      {
        month: string;
        categoryId: string;
        category: string;
        assignedCount: number;
        completedCount: number;
        completionPercentage: number;
      }
    >();

    for (const row of rows) {
      const month = getMonth(row.assignedAt);
      const key = `${month}:${row.course.categoryId}`;
      const item =
        grouped.get(key) ??
        {
          month,
          categoryId: row.course.categoryId,
          category: row.course.category.name,
          assignedCount: 0,
          completedCount: 0,
          completionPercentage: 0
        };

      item.assignedCount += 1;
      if (row.status === "COMPLETED") {
        item.completedCount += 1;
      }
      item.completionPercentage =
        item.assignedCount === 0
          ? 0
          : Number(((item.completedCount / item.assignedCount) * 100).toFixed(2));
      grouped.set(key, item);
    }

    const completionPercentage =
      summary.totalAssignments === 0
        ? 0
        : Number(((summary.completedAssignments / summary.totalAssignments) * 100).toFixed(2));

    return {
      summary: {
        ...summary,
        completionPercentage
      },
      items: Array.from(grouped.values()).sort((a, b) =>
        `${b.month}${b.category}`.localeCompare(`${a.month}${a.category}`)
      )
    };
  }
};
