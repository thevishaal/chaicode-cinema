import { z } from "zod";

export const movieSchema = z.object({
  title: z.string().min(2).max(500),
  language: z.string().min(2).max(50),
  duration: z.number().positive().int().describe("Duration in minutes"),
  posterUrl: z.string().nullable().nullish(),
  releaseDate: z.date().nullable().nullish(),
});

export type MovieInput = z.infer<typeof movieSchema>;
