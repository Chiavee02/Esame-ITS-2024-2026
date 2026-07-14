import { z } from "zod";

const optionalDate = z.preprocess((value) => {
  if (value === "" || value === undefined) {
    return undefined;
  }
  return value;
}, z.coerce.date().optional());

export const academyStatisticsQuerySchema = z.object({
  month: z
    .string()
    .regex(/^\d{4}-\d{2}$/, "Il mese deve essere nel formato YYYY-MM")
    .optional(),
  from: optionalDate,
  to: optionalDate,
  categoryId: z.string().uuid().optional(),
  employeeId: z.string().uuid().optional()
});

export type AcademyStatisticsQuery = z.infer<typeof academyStatisticsQuerySchema>;
