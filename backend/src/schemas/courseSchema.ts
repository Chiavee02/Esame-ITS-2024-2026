import { z } from "zod";
import { paginationQuerySchema } from "./commonSchema";

const optionalBoolean = z.preprocess((value) => {
  if (value === "" || value === undefined) {
    return undefined;
  }
  if (value === "true") {
    return true;
  }
  if (value === "false") {
    return false;
  }
  return value;
}, z.boolean().optional());

export const courseQuerySchema = paginationQuerySchema.extend({
  categoryId: z.string().uuid().optional(),
  active: optionalBoolean,
  mandatory: optionalBoolean,
  sortBy: z.enum(["title", "createdAt", "durationHours"]).default("createdAt")
});

export const createCourseSchema = z.object({
  title: z.string().trim().min(2, "Il titolo e obbligatorio").max(160),
  description: z.string().trim().min(5, "La descrizione e obbligatoria").max(2000),
  categoryId: z.string().uuid("Categoria non valida"),
  durationHours: z.coerce.number().int().positive("La durata deve essere maggiore di zero"),
  mandatory: z.boolean().default(false),
  active: z.boolean().default(true)
});

export const updateCourseSchema = createCourseSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  "Almeno un campo e obbligatorio"
);

export type CourseQuery = z.infer<typeof courseQuerySchema>;
export type CreateCourseInput = z.infer<typeof createCourseSchema>;
export type UpdateCourseInput = z.infer<typeof updateCourseSchema>;
