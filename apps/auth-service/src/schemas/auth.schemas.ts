import { z } from "zod";

export const registerSchema = z.object({
  name: z.string().min(1, "name is required"),
  email: z.string().email("valid email address is required"),
  password: z
    .string()
    .min(6, "passoword is required and should be minimum 6 characters long"),
});

export const loginSchema = z.object({
  email: z.string().email("valid email address is required"),
  password: z
    .string()
    .min(6, "password is required and should be minimum 6 characters long"),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
