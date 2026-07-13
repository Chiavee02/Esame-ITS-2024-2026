import { Router } from "express";
import { authController } from "../controllers/authController";
import { authenticate } from "../middlewares/authenticate";
import { validate } from "../middlewares/validate";
import { loginSchema, registerSchema } from "../schemas/authSchema";

export const authRoutes = Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a normal user
 */
authRoutes.post("/register", validate({ body: registerSchema }), authController.register);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login as user or administrator using the requested role
 */
authRoutes.post("/login", validate({ body: loginSchema }), authController.login);

/**
 * @openapi
 * /api/auth/me:
 *   get:
 *     tags: [Auth]
 *     summary: Get the authenticated user profile
 */
authRoutes.get("/me", authenticate, authController.me);
