import { AssignmentStatus } from "@prisma/client";
import { z } from "zod";
import { paginationQuerySchema } from "./commonSchema";

const optionalDate = z.preprocess((value) => {
  if (value === "" || value === undefined) {
    return undefined;
  }
  return value;
}, z.coerce.date().optional());

export const assignmentQuerySchema = paginationQuerySchema.extend({
  status: z.nativeEnum(AssignmentStatus).optional(),
  categoryId: z.string().uuid().optional(),
  courseId: z.string().uuid().optional(),
  employeeId: z.string().uuid().optional(),
  assignedFrom: optionalDate,
  assignedTo: optionalDate,
  dueFrom: optionalDate,
  dueTo: optionalDate,
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, "Il mese deve essere nel formato YYYY-MM")
    .optional(),
  sortBy: z.enum(["assignedAt", "dueDate", "createdAt"]).default("dueDate")
});

const assignmentBaseSchema = z
  .object({
    courseId: z.string().uuid("Corso non valido"),
    employeeId: z.string().uuid("Dipendente non valido"),
    assignedAt: z.coerce.date().optional(),
    dueDate: z.coerce.date()
  });

export const createAssignmentSchema = assignmentBaseSchema
  .refine((data) => !data.assignedAt || data.dueDate >= data.assignedAt, {
    path: ["dueDate"],
    message: "La scadenza non puo essere precedente alla data di assegnazione"
  });

export const updateAssignmentSchema = assignmentBaseSchema.partial().refine(
  (data) => Object.keys(data).length > 0,
  "Almeno un campo e obbligatorio"
).refine(
  (data) => !data.assignedAt || !data.dueDate || data.dueDate >= data.assignedAt,
  {
    path: ["dueDate"],
    message: "La scadenza non puo essere precedente alla data di assegnazione"
  }
);

export type AssignmentQuery = z.infer<typeof assignmentQuerySchema>;
export type CreateAssignmentInput = z.infer<typeof createAssignmentSchema>;
export type UpdateAssignmentInput = z.infer<typeof updateAssignmentSchema>;
