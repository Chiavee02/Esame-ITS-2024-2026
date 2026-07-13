import { apiClient } from "./client";
import { ApiResponse, ListQuery, PaginationMeta } from "../types/api";
import { RegisterRequest, User } from "../types/auth";

export type AdminOverview = {
  usersCount: number;
  adminsCount: number;
};

type PaginatedUsers = {
  data: User[];
  meta: PaginationMeta;
};

const listUsersByPath = async (path: string, query: ListQuery): Promise<PaginatedUsers> => {
  const response = await apiClient.get<ApiResponse<User[]>>(path, { params: query });

  return {
    data: response.data.data ?? [],
    meta:
      response.data.meta ?? {
        page: 1,
        limit: 10,
        total: 0,
        totalPages: 1
      }
  };
};

export const adminApi = {
  overview: async () => {
    const response = await apiClient.get<ApiResponse<AdminOverview>>("/admin/overview");
    return response.data.data!;
  },

  listUsers: (query: ListQuery) => listUsersByPath("/admin/users", query),

  listAdmins: (query: ListQuery) => listUsersByPath("/admin/admins", query),

  createAdmin: async (payload: RegisterRequest) => {
    const response = await apiClient.post<ApiResponse<User>>("/admin/admins", payload);
    return response.data.data!;
  }
};
