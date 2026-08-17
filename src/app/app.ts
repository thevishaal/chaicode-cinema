import express, { Application } from "express";

import "./common/db/index";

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

  return app;
}
