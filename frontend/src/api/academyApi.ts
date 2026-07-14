import { apiClient } from "./client";
import { ApiResponse, ListQuery, PaginationMeta } from "../types/api";
import { EmployeeWithStats } from "../types/academy";
import { RegisterRequest, User } from "../types/auth";

const defaultMeta: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1
};

export const academyApi = {
  listEmployees: async (query: ListQuery) => {
    const response = await apiClient.get<ApiResponse<EmployeeWithStats[]>>("/academy/employees", {
      params: query
    });
    return {
      data: response.data.data ?? [],
      meta: response.data.meta ?? defaultMeta
    };
  },

  listReferents: async (query: ListQuery) => {
    const response = await apiClient.get<ApiResponse<User[]>>("/academy/referents", {
      params: query
    });
    return {
      data: response.data.data ?? [],
      meta: response.data.meta ?? defaultMeta
    };
  },

  createReferent: async (payload: RegisterRequest) => {
    const response = await apiClient.post<ApiResponse<User>>("/academy/referents", payload);
    return response.data.data!;
  }
};
