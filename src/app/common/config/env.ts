import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce.number().default(8080),
  NODE_ENV: z.string().nonempty(),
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
