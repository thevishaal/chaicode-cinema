import http from "node:http";
import { createApplication } from "./app/app";
import { env } from "./app/common/config/env";

async function main(): Promise<void> {
  const server: http.Server = http.createServer(createApplication());

  const PORT = env.PORT ?? 8080;

  server.listen(PORT, () => {
    console.log(`[Server] running in ${env.NODE_ENV} mode`);
    console.log(`[Server] listening on PORT: ${env.PORT}`);
  });
}

main().catch((err) => {
  console.log(`[Error] coming from starting...`);
  console.log(`[Error]:`, err);
  process.exit(1);
});
