import { NextFunction, Request, Response } from "express";
import { z, ZodTypeAny } from "zod";
import { AppError } from "../utils/appError";

type RequestSchema = {
  body?: ZodTypeAny;
  params?: ZodTypeAny;
  query?: ZodTypeAny;
};

const formatIssues = (error: z.ZodError) =>
  error.issues.map((issue) => ({
    field: issue.path.join("."),
    message: issue.message
  }));

export const validate =
  (schema: RequestSchema) => (req: Request, _res: Response, next: NextFunction) => {
    req.validated = req.validated ?? {};

    const parsedBody = schema.body?.safeParse(req.body);
    if (parsedBody && !parsedBody.success) {
      return next(new AppError("Validation failed", 400, formatIssues(parsedBody.error)));
    }
    if (parsedBody?.success) {
      req.body = parsedBody.data;
      req.validated.body = parsedBody.data;
    }

    const parsedParams = schema.params?.safeParse(req.params);
    if (parsedParams && !parsedParams.success) {
      return next(new AppError("Invalid route parameters", 400, formatIssues(parsedParams.error)));
    }
    if (parsedParams?.success) {
      req.params = parsedParams.data;
      req.validated.params = parsedParams.data;
    }

    const parsedQuery = schema.query?.safeParse(req.query);
    if (parsedQuery && !parsedQuery.success) {
      return next(new AppError("Invalid query parameters", 400, formatIssues(parsedQuery.error)));
    }
    if (parsedQuery?.success) {
      req.validated.query = parsedQuery.data;
    }

    return next();
  };
