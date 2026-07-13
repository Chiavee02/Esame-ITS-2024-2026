import { GenericStatus } from "@prisma/client";
import { z } from "zod";
import { paginationQuerySchema } from "./commonSchema";

const titleSchema = z.string().trim().min(2).max(120);
const descriptionSchema = z.string().trim().max(1000).optional().nullable();

export const createGenericEntitySchema = z.object({
  title: titleSchema,
  description: descriptionSchema,
  status: z.nativeEnum(GenericStatus).default(GenericStatus.ACTIVE)
});

export const updateGenericEntitySchema = createGenericEntitySchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  {
    message: "At least one field is required"
  }
);

export const genericEntityQuerySchema = paginationQuerySchema.extend({
  status: z.nativeEnum(GenericStatus).optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  sortBy: z.enum(["title", "status", "createdAt", "updatedAt"]).default("createdAt")
});

export type CreateGenericEntityInput = z.infer<typeof createGenericEntitySchema>;
export type UpdateGenericEntityInput = z.infer<typeof updateGenericEntitySchema>;
export type GenericEntityQuery = z.infer<typeof genericEntityQuerySchema>;
