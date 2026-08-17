import { z } from "zod";

export const signUpSchema = z.object({
  name: z.string().trim().min(2).max(255),
  email: z.email().trim().toLowerCase(),
  password: z.string().min(8),
});

export type SignUpInput = z.infer<typeof signUpSchema>;
