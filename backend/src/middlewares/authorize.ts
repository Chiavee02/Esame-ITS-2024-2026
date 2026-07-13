import { Role } from "@prisma/client";
import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/appError";

export const authorize =
  (...roles: Role[]) =>
  (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError("Authentication is required", 401));
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError("You are not authorized to access this resource", 403));
    }

    return next();
  };
