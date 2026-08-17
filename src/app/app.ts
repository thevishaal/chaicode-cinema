import express, { Application } from "express";

import "./common/db/index";
import { errorHandler } from "./common/middlewares/error-middleware";

import AuthRoutes from "./module/auth/auth-route";

export function createApplication(): Application {
  const app: Application = express();

  // health route
  app.get("/health", (_req: express.Request, res: express.Response) => {
    res.status(200).json({
      success: true,
      message: "Server is healthy",
      data: {
        timestamp: new Date().toISOString(),
      },
    });
  });

  app.use("/api/auth", AuthRoutes);

  // middlewares
  app.use(errorHandler);

  return app;
}
