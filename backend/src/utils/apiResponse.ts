import { Response } from "express";
import { ApiResponse, PaginationMeta } from "../types/api";

export const sendSuccess = <T>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T,
  meta?: PaginationMeta
) => {
  const response: ApiResponse<T> = {
    success: true,
    message,
    data,
    meta
  };

  return res.status(statusCode).json(response);
};
