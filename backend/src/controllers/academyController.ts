import { Request, Response } from "express";
import { UserListQuery } from "../schemas/userSchema";
import { academyService } from "../services/academyService";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";

export const academyController = {
  listEmployees: asyncHandler(async (req: Request, res: Response) => {
    const query = req.validated?.query as UserListQuery;
    const result = await academyService.listEmployees(query);
    sendSuccess(res, 200, "Dipendenti caricati correttamente", result.data, result.meta);
  }),

  listReferents: asyncHandler(async (req: Request, res: Response) => {
    const query = req.validated?.query as UserListQuery;
    const result = await academyService.listReferents(query);
    sendSuccess(res, 200, "Referenti Academy caricati correttamente", result.data, result.meta);
  }),

  createReferent: asyncHandler(async (req: Request, res: Response) => {
    const referent = await academyService.createReferent(req.body);
    sendSuccess(res, 201, "Referente Academy creato correttamente", referent);
  })
};
