CREATE TABLE "shows" (
	"id" serial PRIMARY KEY,
	"movie_id" integer NOT NULL,
	"start_time" timestamp NOT NULL,
	"end_time" timestamp NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "unique_movie_show" UNIQUE("movie_id","start_time","end_time")
);
--> statement-breakpoint
ALTER TABLE "shows" ADD CONSTRAINT "shows_movie_id_movies_id_fkey" FOREIGN KEY ("movie_id") REFERENCES "movies"("id");