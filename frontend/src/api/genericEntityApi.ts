import { apiClient } from "./client";
import { ApiResponse, PaginationMeta } from "../types/api";
import {
  GenericEntity,
  GenericEntityFormData,
  GenericEntityQuery
} from "../types/genericEntity";

type PaginatedGenericEntities = {
  data: GenericEntity[];
  meta: PaginationMeta;
};

export const genericEntityApi = {
  list: async (query: GenericEntityQuery): Promise<PaginatedGenericEntities> => {
    const response = await apiClient.get<ApiResponse<GenericEntity[]>>("/generic-entities", {
      params: query
    });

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
  },

  getById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<GenericEntity>>(`/generic-entities/${id}`);
    return response.data.data!;
  },

  create: async (payload: GenericEntityFormData) => {
    const response = await apiClient.post<ApiResponse<GenericEntity>>("/generic-entities", payload);
    return response.data.data!;
  },

  update: async (id: string, payload: Partial<GenericEntityFormData>) => {
    const response = await apiClient.put<ApiResponse<GenericEntity>>(
      `/generic-entities/${id}`,
      payload
    );
    return response.data.data!;
  },

  delete: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<GenericEntity>>(`/generic-entities/${id}`);
    return response.data.data!;
  }
};
