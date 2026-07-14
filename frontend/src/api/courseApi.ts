import { apiClient } from "./client";
import { ApiResponse, ListQuery, PaginationMeta } from "../types/api";
import { Course, CourseFormData } from "../types/academy";

export type CourseQuery = ListQuery & {
  categoryId?: string;
  active?: boolean | "";
  mandatory?: boolean | "";
  sortBy?: "title" | "createdAt" | "durationHours";
};

const defaultMeta: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1
};

export const courseApi = {
  list: async (query: CourseQuery) => {
    const response = await apiClient.get<ApiResponse<Course[]>>("/courses", { params: query });
    return {
      data: response.data.data ?? [],
      meta: response.data.meta ?? defaultMeta
    };
  },

  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<Course>>(`/courses/${id}`);
    return response.data.data!;
  },

  create: async (payload: CourseFormData) => {
    const response = await apiClient.post<ApiResponse<Course>>("/courses", payload);
    return response.data.data!;
  },

  update: async (id: string, payload: Partial<CourseFormData>) => {
    const response = await apiClient.put<ApiResponse<Course>>(`/courses/${id}`, payload);
    return response.data.data!;
  },

  remove: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<Course>>(`/courses/${id}`);
    return response.data.data!;
  },

  activate: async (id: string) => {
    const response = await apiClient.put<ApiResponse<Course>>(`/courses/${id}/activate`);
    return response.data.data!;
  },

  deactivate: async (id: string) => {
    const response = await apiClient.put<ApiResponse<Course>>(`/courses/${id}/deactivate`);
    return response.data.data!;
  }
};
