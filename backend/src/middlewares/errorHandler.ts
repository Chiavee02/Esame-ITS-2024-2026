import { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { ApiResponse } from "../types/api";
import { AppError } from "../utils/appError";
import { env } from "../config/env";

export const notFoundHandler = (req: Request, _res: Response, next: NextFunction) => {
  next(new AppError(`Route not found: ${req.method} ${req.originalUrl}`, 404));
};

export const errorHandler = (
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) => {
  if (error instanceof AppError) {
    const response: ApiResponse<never> = {
      success: false,
      message: error.message,
      errors: error.errors
    };

    return res.status(error.statusCode).json(response);
  }

  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002") {
    const response: ApiResponse<never> = {
      success: false,
      message: "A record with this unique value already exists",
      errors: [{ message: "Unique constraint violation" }]
    };

    return res.status(409).json(response);
  }

  if (error instanceof Prisma.PrismaClientInitializationError) {
    const response: ApiResponse<never> = {
      success: false,
      message: "Database connection failed. Check PostgreSQL status and DATABASE_URL credentials.",
      errors:
        env.NODE_ENV === "development"
          ? [
              {
                message:
                  "Prisma could not connect to PostgreSQL. The DATABASE_URL value was not printed for security."
              }
            ]
          : undefined
    };

    return res.status(503).json(response);
  }

  const response: ApiResponse<never> = {
    success: false,
    message: "Internal server error",
    errors:
      env.NODE_ENV === "development" && error instanceof Error
        ? [{ message: error.message }]
        : undefined
  };

  return res.status(500).json(response);
};
