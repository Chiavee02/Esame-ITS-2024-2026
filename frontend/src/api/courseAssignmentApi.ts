import { apiClient } from "./client";
import { ApiResponse, ListQuery, PaginationMeta } from "../types/api";
import { AssignmentFormData, AssignmentStatus, CourseAssignment } from "../types/academy";

export type AssignmentQuery = ListQuery & {
  status?: AssignmentStatus | "";
  categoryId?: string;
  courseId?: string;
  employeeId?: string;
  assignedFrom?: string;
  assignedTo?: string;
  dueFrom?: string;
  dueTo?: string;
  month?: string;
  sortBy?: "assignedAt" | "dueDate" | "createdAt";
};

const defaultMeta: PaginationMeta = {
  page: 1,
  limit: 10,
  total: 0,
  totalPages: 1
};

export const courseAssignmentApi = {
  list: async (query: AssignmentQuery) => {
    const response = await apiClient.get<ApiResponse<CourseAssignment[]>>("/course-assignments", {
      params: query
    });
    return {
      data: response.data.data ?? [],
      meta: response.data.meta ?? defaultMeta
    };
  },

  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<CourseAssignment>>(`/course-assignments/${id}`);
    return response.data.data!;
  },

  create: async (payload: AssignmentFormData) => {
    const response = await apiClient.post<ApiResponse<CourseAssignment>>(
      "/course-assignments",
      payload
    );
    return response.data.data!;
  },

  update: async (id: string, payload: Partial<AssignmentFormData>) => {
    const response = await apiClient.put<ApiResponse<CourseAssignment>>(
      `/course-assignments/${id}`,
      payload
    );
    return response.data.data!;
  },

  complete: async (id: string) => {
    const response = await apiClient.put<ApiResponse<CourseAssignment>>(
      `/course-assignments/${id}/complete`
    );
    return response.data.data!;
  },

  cancel: async (id: string) => {
    const response = await apiClient.put<ApiResponse<CourseAssignment>>(
      `/course-assignments/${id}/cancel`
    );
    return response.data.data!;
  },

  remove: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<CourseAssignment>>(
      `/course-assignments/${id}`
    );
    return response.data.data!;
  }
};
