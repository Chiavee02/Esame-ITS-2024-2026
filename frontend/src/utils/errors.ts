import { AxiosError } from "axios";
import { ApiResponse } from "../types/api";

export const getErrorMessage = (error: unknown, fallback = "Operazione non completata") => {
  if (error instanceof AxiosError) {
    const response = error.response?.data as ApiResponse<unknown> | undefined;
    return response?.message ?? fallback;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};
