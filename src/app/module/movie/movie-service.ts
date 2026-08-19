import { MovieInput } from "./dtos/movie-dto";
import { MovieRepository } from "./movie-repository";

export class MovieServices {
  static async getAllMovies() {
    const movies = await MovieRepository.getAllMovies();
    return movies;
  }

  static async insertMovie(data: MovieInput) {
    const movie = await MovieRepository.insertMovie(data);

    return movie;
  }
}
