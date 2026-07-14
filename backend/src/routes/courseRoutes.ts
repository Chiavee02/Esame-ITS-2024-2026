import { Role } from "@prisma/client";
import { Router } from "express";
import { courseController } from "../controllers/courseController";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { validate } from "../middlewares/validate";
import { uuidParamSchema } from "../schemas/commonSchema";
import { courseQuerySchema, createCourseSchema, updateCourseSchema } from "../schemas/courseSchema";

export const courseRoutes = Router();

courseRoutes.use(authenticate);
courseRoutes.get("/", validate({ query: courseQuerySchema }), courseController.list);
courseRoutes.get("/:id", validate({ params: uuidParamSchema }), courseController.getById);
courseRoutes.post(
  "/",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ body: createCourseSchema }),
  courseController.create
);
courseRoutes.put(
  "/:id",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema, body: updateCourseSchema }),
  courseController.update
);
courseRoutes.delete(
  "/:id",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema }),
  courseController.delete
);
courseRoutes.put(
  "/:id/deactivate",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema }),
  courseController.deactivate
);
courseRoutes.put(
  "/:id/activate",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema }),
  courseController.activate
);
