import { z } from "zod";

export const courseFormSchema = z.object({
  title: z.string().trim().min(2, "Titolo obbligatorio").max(160),
  description: z.string().trim().min(5, "Descrizione obbligatoria").max(2000),
  categoryId: z.string().uuid("Categoria obbligatoria"),
  durationHours: z.coerce.number().int().positive("La durata deve essere maggiore di zero"),
  mandatory: z.boolean(),
  active: z.boolean()
});

export type CourseFormValues = z.infer<typeof courseFormSchema>;
