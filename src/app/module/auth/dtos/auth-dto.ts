import { email, z } from "zod";

export const signUpSchema = z.object({
  name: z.string().trim().min(2).max(255),
  email: z.email().trim().toLowerCase(),
  password: z.string().min(8),
});

export const signInSchema = z.object({
  email: z.email().trim().toLowerCase(),
  password: z.string(),
});

export const forgotPasswordSchema = z.object({
  email: z.email().trim().toLowerCase(),
});

export const resetPasswordSchema = z.object({
  password: z.string().min(8),
  token: z.string().nonempty(),
});

export const changePasswordSchema = z.object({
  password: z.string().min(8),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
export type SignInInput = z.infer<typeof signInSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
