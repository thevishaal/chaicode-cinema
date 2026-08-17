ALTER TABLE "shows" DROP CONSTRAINT "unique_movie_show";--> statement-breakpoint
ALTER TABLE "shows" ADD CONSTRAINT "unique_movie_show" UNIQUE("movie_id","start_time");