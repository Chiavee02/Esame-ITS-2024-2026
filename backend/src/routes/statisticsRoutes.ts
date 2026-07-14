import { Role } from "@prisma/client";
import { Router } from "express";
import { statisticsController } from "../controllers/statisticsController";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { validate } from "../middlewares/validate";
import { academyStatisticsQuerySchema } from "../schemas/statisticsSchema";

export const statisticsRoutes = Router();

statisticsRoutes.use(authenticate, authorize(Role.REFERENTE_ACADEMY));
statisticsRoutes.get("/academy", validate({ query: academyStatisticsQuerySchema }), statisticsController.academy);
statisticsRoutes.get("/academy/summary", validate({ query: academyStatisticsQuerySchema }), statisticsController.academy);
