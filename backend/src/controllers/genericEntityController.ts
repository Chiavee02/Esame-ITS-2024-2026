import { Request, Response } from "express";
import { GenericEntityQuery } from "../schemas/genericEntitySchema";
import { genericEntityService } from "../services/genericEntityService";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";

export const genericEntityController = {
  list: asyncHandler(async (req: Request, res: Response) => {
    const query = req.validated?.query as GenericEntityQuery;
    const result = await genericEntityService.list(query);
    sendSuccess(res, 200, "Generic records loaded successfully", result.data, result.meta);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const entity = await genericEntityService.getById(params.id);
    sendSuccess(res, 200, "Generic record loaded successfully", entity);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const entity = await genericEntityService.create(req.body);
    sendSuccess(res, 201, "Generic record created successfully", entity);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const entity = await genericEntityService.update(params.id, req.body);
    sendSuccess(res, 200, "Generic record updated successfully", entity);
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const entity = await genericEntityService.delete(params.id);
    sendSuccess(res, 200, "Generic record deleted successfully", entity);
  })
};
