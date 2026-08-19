import { Request, Response, NextFunction } from "express";
import { ApiResponse } from "../../common/utils/api-response";
import { MovieServices } from "./movie-service";
import { movieSchema } from "./dtos/movie-dto";

export class MovieController {
  static async getAllMovies(req: Request, res: Response, next: NextFunction) {
    try {
      const movies = await MovieServices.getAllMovies();
      ApiResponse.ok(res, "All movies are fetched", movies);
    } catch (error) {
      next(error);
    }
  }

  static async insertMovie(req: Request, res: Response, next: NextFunction) {
    try {
      const validatedData = movieSchema.parse(req.body);
      const movie = await MovieServices.insertMovie(validatedData);

      ApiResponse.created(res, "Movie created successfully", movie);
    } catch (error) {
      next(error);
    }
  }
}
