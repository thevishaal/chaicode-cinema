CREATE TABLE "movies" (
	"id" serial PRIMARY KEY,
	"title" varchar(500) NOT NULL,
	"language" varchar(50) NOT NULL,
	"duration" integer NOT NULL,
	"poster_url" varchar(600),
	"release_date" date,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
