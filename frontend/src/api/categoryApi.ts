import { apiClient } from "./client";
import { ApiResponse } from "../types/api";
import { Category } from "../types/academy";

export const categoryApi = {
  list: async () => {
    const response = await apiClient.get<ApiResponse<Category[]>>("/categories");
    return response.data.data ?? [];
  }
};
