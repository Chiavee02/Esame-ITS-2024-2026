import { apiClient } from "./client";
import { ApiResponse } from "../types/api";
import { AcademyStatistics } from "../types/academy";

export type StatisticsQuery = {
  month?: string;
  from?: string;
  to?: string;
  categoryId?: string;
  employeeId?: string;
};

export const statisticsApi = {
  academy: async (query: StatisticsQuery) => {
    const response = await apiClient.get<ApiResponse<AcademyStatistics>>("/statistics/academy", {
      params: query
    });
    return response.data.data!;
  }
};
