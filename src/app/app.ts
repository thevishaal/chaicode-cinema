import express, { Application } from "express";
import cookieParser from "cookie-parser";

import "./common/db/index";
import { errorHandler } from "./common/middlewares/error-middleware";
import { authenticationMiddleware } from "./common/middlewares/authenticate-middleware";

import AuthRoutes from "./module/auth/auth-route";
import MovieRoutes from "./module/movie/movie-routes";
import BookingRoutes from "./module/booking/booking-routes";

export function createApplication(): Application {
  const app: Application = express();

  // middlewares
  app.use(express.json());
  app.use(cookieParser());
  app.use(authenticationMiddleware());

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
  app.use("/api/movies", MovieRoutes);
  app.use("/api/bookings", BookingRoutes);

  // middlewares
  app.use(errorHandler);

  return app;
}
