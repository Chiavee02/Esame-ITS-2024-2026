import { Request, Response } from "express";
import { AssignmentQuery } from "../schemas/courseAssignmentSchema";
import { courseAssignmentService } from "../services/courseAssignmentService";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";

export const courseAssignmentController = {
  list: asyncHandler(async (req: Request, res: Response) => {
    const query = req.validated?.query as AssignmentQuery;
    const result = await courseAssignmentService.list(query, req.user!);
    sendSuccess(res, 200, "Assegnazioni caricate correttamente", result.data, result.meta);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const assignment = await courseAssignmentService.getById(params.id, req.user!);
    sendSuccess(res, 200, "Assegnazione caricata correttamente", assignment);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const assignment = await courseAssignmentService.create(req.body, req.user!.id);
    sendSuccess(res, 201, "Assegnazione creata correttamente", assignment);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const assignment = await courseAssignmentService.update(params.id, req.body);
    sendSuccess(res, 200, "Assegnazione aggiornata correttamente", assignment);
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const assignment = await courseAssignmentService.cancel(params.id);
    sendSuccess(res, 200, "Assegnazione annullata correttamente", assignment);
  }),

  complete: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const assignment = await courseAssignmentService.complete(params.id, req.user!);
    sendSuccess(res, 200, "Corso completato correttamente", assignment);
  }),

  cancel: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const assignment = await courseAssignmentService.cancel(params.id);
    sendSuccess(res, 200, "Assegnazione annullata correttamente", assignment);
  })
};
