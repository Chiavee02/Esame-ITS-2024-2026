import { Router } from "express";
import { categoryController } from "../controllers/categoryController";
import { authenticate } from "../middlewares/authenticate";

export const categoryRoutes = Router();

categoryRoutes.use(authenticate);
categoryRoutes.get("/", categoryController.list);
