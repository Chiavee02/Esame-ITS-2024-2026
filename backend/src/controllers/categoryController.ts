import { Request, Response } from "express";
import { categoryService } from "../services/categoryService";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";

export const categoryController = {
  list: asyncHandler(async (_req: Request, res: Response) => {
    const categories = await categoryService.listActive();
    sendSuccess(res, 200, "Categorie caricate correttamente", categories);
  })
};
