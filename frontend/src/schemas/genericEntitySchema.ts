import { z } from "zod";

export const genericEntityFormSchema = z.object({
  title: z.string().trim().min(2, "Minimo 2 caratteri").max(120),
  description: z.string().trim().max(1000).optional(),
  status: z.enum(["ACTIVE", "INACTIVE", "ARCHIVED"])
});

export type GenericEntityFormValues = z.infer<typeof genericEntityFormSchema>;
