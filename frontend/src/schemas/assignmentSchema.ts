import { z } from "zod";

export const assignmentFormSchema = z
  .object({
    courseId: z.string().uuid("Corso obbligatorio"),
    employeeId: z.string().uuid("Dipendente obbligatorio"),
    assignedAt: z.string().min(1, "Data assegnazione obbligatoria"),
    dueDate: z.string().min(1, "Scadenza obbligatoria")
  })
  .refine((data) => new Date(data.dueDate) >= new Date(data.assignedAt), {
    path: ["dueDate"],
    message: "La scadenza non puo precedere l'assegnazione"
  });

export type AssignmentFormValues = z.infer<typeof assignmentFormSchema>;
