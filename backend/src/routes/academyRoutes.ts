import { Role } from "@prisma/client";
import { Router } from "express";
import { academyController } from "../controllers/academyController";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { validate } from "../middlewares/validate";
import { createAdminSchema } from "../schemas/authSchema";
import { userListQuerySchema } from "../schemas/userSchema";

export const academyRoutes = Router();

academyRoutes.use(authenticate, authorize(Role.REFERENTE_ACADEMY));
academyRoutes.get("/employees", validate({ query: userListQuerySchema }), academyController.listEmployees);
academyRoutes.get("/referents", validate({ query: userListQuerySchema }), academyController.listReferents);
academyRoutes.post("/referents", validate({ body: createAdminSchema }), academyController.createReferent);
