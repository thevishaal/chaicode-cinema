import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().int().positive().default(8080),
  NODE_ENV: z.string().nonempty(),
  DATABASE_URL: z.string().startsWith("postgresql", {
    message: "Must be a valid database connection string",
  }),
  APP_URL: z.string().nonempty(),

  JWT_ACCESS_SECRET: z.string(),
  JWT_REFRESH_SECRET: z.string(),
  JWT_ACCESS_EXPIRES_IN: z.string().default("15m"),
  JWT_REFRESH_EXPIRES_IN: z.string().default("7d"),
});

type EnvSchemaType = z.infer<typeof envSchema>;

function createEnv(env: NodeJS.ProcessEnv): EnvSchemaType {
  const validatedData = envSchema.safeParse(env);

  if (!validatedData.success) {
    console.log("[Error] from environment variables...");
    console.log("[Error]:", validatedData.error.issues);
    process.exit(1);
  }

  return validatedData.data;
}

export const env = createEnv(process.env);
