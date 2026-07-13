import { Role } from "@prisma/client";
import { z } from "zod";
import { paginationQuerySchema } from "./commonSchema";

export const userListQuerySchema = paginationQuerySchema.extend({
  role: z.nativeEnum(Role).optional()
});

export type UserListQuery = z.infer<typeof userListQuerySchema>;
