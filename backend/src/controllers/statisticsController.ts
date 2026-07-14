import { Request, Response } from "express";
import { AcademyStatisticsQuery } from "../schemas/statisticsSchema";
import { statisticsService } from "../services/statisticsService";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";

export const statisticsController = {
  academy: asyncHandler(async (req: Request, res: Response) => {
    const query = req.validated?.query as AcademyStatisticsQuery;
    const statistics = await statisticsService.academy(query);
    sendSuccess(res, 200, "Statistiche Academy caricate correttamente", statistics);
  })
};
