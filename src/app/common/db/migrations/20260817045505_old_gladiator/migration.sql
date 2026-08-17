CREATE TABLE "seats" (
	"id" serial PRIMARY KEY,
	"name" varchar(5) NOT NULL UNIQUE,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
