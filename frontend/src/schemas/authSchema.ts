import { z } from "zod";

const passwordSchema = z.string().min(8, "Minimo 8 caratteri");
const nameSchema = z.string().trim().min(2, "Minimo 2 caratteri").max(80);

export const loginFormSchema = z.object({
  email: z.string().trim().email("Email non valida"),
  password: z.string().min(1, "Password obbligatoria")
});

export const registerFormSchema = z
  .object({
    firstName: nameSchema,
    lastName: nameSchema,
    email: z.string().trim().email("Email non valida"),
    password: passwordSchema,
    confirmPassword: passwordSchema
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Le password non coincidono"
  });

export type LoginFormValues = z.infer<typeof loginFormSchema>;
export type RegisterFormValues = z.infer<typeof registerFormSchema>;
