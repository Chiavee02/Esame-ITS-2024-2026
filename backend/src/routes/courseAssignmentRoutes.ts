import { Role } from "@prisma/client";
import { Router } from "express";
import { courseAssignmentController } from "../controllers/courseAssignmentController";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { validate } from "../middlewares/validate";
import { uuidParamSchema } from "../schemas/commonSchema";
import {
  assignmentQuerySchema,
  createAssignmentSchema,
  updateAssignmentSchema
} from "../schemas/courseAssignmentSchema";

export const courseAssignmentRoutes = Router();

courseAssignmentRoutes.use(authenticate);
courseAssignmentRoutes.get(
  "/",
  validate({ query: assignmentQuerySchema }),
  courseAssignmentController.list
);
courseAssignmentRoutes.get(
  "/:id",
  validate({ params: uuidParamSchema }),
  courseAssignmentController.getById
);
courseAssignmentRoutes.post(
  "/",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ body: createAssignmentSchema }),
  courseAssignmentController.create
);
courseAssignmentRoutes.put(
  "/:id",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema, body: updateAssignmentSchema }),
  courseAssignmentController.update
);
courseAssignmentRoutes.delete(
  "/:id",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema }),
  courseAssignmentController.delete
);
courseAssignmentRoutes.put(
  "/:id/complete",
  authorize(Role.DIPENDENTE),
  validate({ params: uuidParamSchema }),
  courseAssignmentController.complete
);
courseAssignmentRoutes.put(
  "/:id/cancel",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema }),
  courseAssignmentController.cancel
);
