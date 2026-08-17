import { drizzle } from "drizzle-orm/node-postgres";
import { env } from "../config/env";
import pg from "pg";

const { Pool } = pg;

const pool = new Pool({
  connectionString: env.DATABASE_URL,
  max: 20, // max connection
  keepAlive: true,
  idleTimeoutMillis: 10000, // close idle connection after 10s
});

pool.on("error", (err) => {
  console.log(`[DB] unexpected Error: ${err.message}`);
});

pool.connect((error, _client, release) => {
  if (error) {
    console.log(`[DB] failed to connect: ${error.message}`);
    process.exit(1);
  }
  release();
  console.log(`[DB] live in ${env.NODE_ENV} mode`);
  console.log(`[DB] connect successfully`);
});

const shutDown = async (signal: string) => {
  console.log(`[DB] ${signal} received - closing pool...`);
  await pool.end();
  console.log(`[DB] Pool closed Exiting`);
  process.exit(0);
};

process.on("SIGTERM", () => shutDown("SIGTERM"));
process.on("SIGINT", () => shutDown("SIGINT"));

export const db = drizzle({ client: pool });
export { pool };
