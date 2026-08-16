import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../config/env";
import pg from "pg";

export const db = drizzle(env.DATABASE_URL!);
