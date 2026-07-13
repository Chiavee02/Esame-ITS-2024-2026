import { Request, Response } from "express";
import { UserListQuery } from "../schemas/userSchema";
import { adminService } from "../services/adminService";
import { asyncHandler } from "../utils/asyncHandler";
import { sendSuccess } from "../utils/apiResponse";

export const adminController = {
  overview: asyncHandler(async (_req: Request, res: Response) => {
    const overview = await adminService.getOverview();
    sendSuccess(res, 200, "Administration overview loaded successfully", overview);
  }),

  listUsers: asyncHandler(async (req: Request, res: Response) => {
    const query = req.validated?.query as UserListQuery;
    const result = await adminService.listUsers(query);
    sendSuccess(res, 200, "Users loaded successfully", result.data, result.meta);
  }),

  listAdmins: asyncHandler(async (req: Request, res: Response) => {
    const query = req.validated?.query as UserListQuery;
    const result = await adminService.listAdmins(query);
    sendSuccess(res, 200, "Administrators loaded successfully", result.data, result.meta);
  }),

  createAdmin: asyncHandler(async (req: Request, res: Response) => {
    const admin = await adminService.createAdmin(req.body);
    sendSuccess(res, 201, "Administrator created successfully", admin);
  })
};
