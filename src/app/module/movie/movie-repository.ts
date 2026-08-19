import { eq } from "drizzle-orm";
import { db } from "../../common/db";
import { moviesTable } from "../../common/db/schema";
import { MovieInput } from "./dtos/movie-dto";

export class MovieRepository {
  static async getAllMovies() {
    const movies = await db.select().from(moviesTable);
    return movies;
  }

  static async insertMovie(data: MovieInput) {
    const movie = db
      .insert(moviesTable)
      .values({
        title: data.title,
        language: data.language,
        duration: data.duration,
        posterUrl: data.posterUrl,
      })
      .returning();
    return movie;
  }

  static async getMovieById(movieId: number) {
    return await db
      .select()
      .from(moviesTable)
      .where(eq(moviesTable.id, movieId));
  }
}
