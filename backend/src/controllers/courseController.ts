import { Request, Response } from "express";
import { CourseQuery } from "../schemas/courseSchema";
import { courseService } from "../services/courseService";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";

export const courseController = {
  list: asyncHandler(async (req: Request, res: Response) => {
    const query = req.validated?.query as CourseQuery;
    const result = await courseService.list(query, req.user!);
    sendSuccess(res, 200, "Corsi caricati correttamente", result.data, result.meta);
  }),

  getById: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const course = await courseService.getById(params.id, req.user!);
    sendSuccess(res, 200, "Corso caricato correttamente", course);
  }),

  create: asyncHandler(async (req: Request, res: Response) => {
    const course = await courseService.create(req.body, req.user!.id);
    sendSuccess(res, 201, "Corso creato correttamente", course);
  }),

  update: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const course = await courseService.update(params.id, req.body);
    sendSuccess(res, 200, "Corso aggiornato correttamente", course);
  }),

  delete: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const course = await courseService.delete(params.id);
    sendSuccess(res, 200, "Corso eliminato correttamente", course);
  }),

  activate: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const course = await courseService.setActive(params.id, true);
    sendSuccess(res, 200, "Corso attivato correttamente", course);
  }),

  deactivate: asyncHandler(async (req: Request, res: Response) => {
    const params = req.validated?.params as { id: string };
    const course = await courseService.setActive(params.id, false);
    sendSuccess(res, 200, "Corso disattivato correttamente", course);
  })
};
