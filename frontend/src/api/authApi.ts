import { apiClient } from "./client";
import { ApiResponse } from "../types/api";
import { AuthPayload, LoginRequest, RegisterRequest, User } from "../types/auth";

export const authApi = {
  login: async (payload: LoginRequest) => {
    const response = await apiClient.post<ApiResponse<AuthPayload>>("/auth/login", payload);
    return response.data.data!;
  },

  register: async (payload: RegisterRequest) => {
    const response = await apiClient.post<ApiResponse<AuthPayload>>("/auth/register", payload);
    return response.data.data!;
  },

  me: async () => {
    const response = await apiClient.get<ApiResponse<User>>("/auth/me");
    return response.data.data!;
  }
};
