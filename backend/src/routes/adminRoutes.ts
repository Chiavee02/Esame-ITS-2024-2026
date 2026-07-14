import { Role } from "@prisma/client";
import { Router } from "express";
import { adminController } from "../controllers/adminController";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { validate } from "../middlewares/validate";
import { createAdminSchema } from "../schemas/authSchema";
import { userListQuerySchema } from "../schemas/userSchema";

export const adminRoutes = Router();

adminRoutes.use(authenticate, authorize(Role.REFERENTE_ACADEMY));

/**
 * @openapi
 * /api/admin/overview:
 *   get:
 *     tags: [Admin]
 *     summary: Get administration counters
 */
adminRoutes.get("/overview", adminController.overview);

/**
 * @openapi
 * /api/admin/users:
 *   get:
 *     tags: [Admin]
 *     summary: List normal users
 */
adminRoutes.get("/users", validate({ query: userListQuerySchema }), adminController.listUsers);

/**
 * @openapi
 * /api/admin/admins:
 *   get:
 *     tags: [Admin]
 *     summary: List administrators
 *   post:
 *     tags: [Admin]
 *     summary: Create a new administrator
 */
adminRoutes.get("/admins", validate({ query: userListQuerySchema }), adminController.listAdmins);
adminRoutes.post("/admins", validate({ body: createAdminSchema }), adminController.createAdmin);
