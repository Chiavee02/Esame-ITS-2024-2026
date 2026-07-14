import { Role } from "@prisma/client";
import { Router } from "express";
import { genericEntityController } from "../controllers/genericEntityController";
import { authenticate } from "../middlewares/authenticate";
import { authorize } from "../middlewares/authorize";
import { validate } from "../middlewares/validate";
import { uuidParamSchema } from "../schemas/commonSchema";
import {
  createGenericEntitySchema,
  genericEntityQuerySchema,
  updateGenericEntitySchema
} from "../schemas/genericEntitySchema";

export const genericEntityRoutes = Router();

genericEntityRoutes.use(authenticate);

/**
 * @openapi
 * /api/generic-entities:
 *   get:
 *     tags: [Generic CRUD]
 *     summary: List generic records with search, filters, sorting and pagination
 *   post:
 *     tags: [Generic CRUD]
 *     summary: Create a generic record
 */
genericEntityRoutes.get(
  "/",
  validate({ query: genericEntityQuerySchema }),
  genericEntityController.list
);
genericEntityRoutes.post(
  "/",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ body: createGenericEntitySchema }),
  genericEntityController.create
);

/**
 * @openapi
 * /api/generic-entities/{id}:
 *   get:
 *     tags: [Generic CRUD]
 *     summary: Get a generic record by id
 *   put:
 *     tags: [Generic CRUD]
 *     summary: Update a generic record
 *   delete:
 *     tags: [Generic CRUD]
 *     summary: Delete a generic record
 */
genericEntityRoutes.get(
  "/:id",
  validate({ params: uuidParamSchema }),
  genericEntityController.getById
);
genericEntityRoutes.put(
  "/:id",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema, body: updateGenericEntitySchema }),
  genericEntityController.update
);
genericEntityRoutes.delete(
  "/:id",
  authorize(Role.REFERENTE_ACADEMY),
  validate({ params: uuidParamSchema }),
  genericEntityController.delete
);
