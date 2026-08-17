import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().trim().min(2).max(255),
  email: z.email().trim().toLowerCase(),
  password: z.string().min(8),
});

export const signInSchema = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string(),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
