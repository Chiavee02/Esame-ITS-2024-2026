import { Router } from "express";
import { academyRoutes } from "./academyRoutes";
import { adminRoutes } from "./adminRoutes";
import { authRoutes } from "./authRoutes";
import { categoryRoutes } from "./categoryRoutes";
import { courseAssignmentRoutes } from "./courseAssignmentRoutes";
import { courseRoutes } from "./courseRoutes";
import { statisticsRoutes } from "./statisticsRoutes";

export const apiRoutes = Router();

apiRoutes.use("/auth", authRoutes);
apiRoutes.use("/academy", academyRoutes);
apiRoutes.use("/admin", adminRoutes);
apiRoutes.use("/categories", categoryRoutes);
apiRoutes.use("/courses", courseRoutes);
apiRoutes.use("/course-assignments", courseAssignmentRoutes);
apiRoutes.use("/statistics", statisticsRoutes);
