import { Router } from "express";
import { MovieController } from "./movie-controller";

const router: Router = Router();

router.get("/", MovieController.getAllMovies);
router.post("/", MovieController.insertMovie);

export default router;
