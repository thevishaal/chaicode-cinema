CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
	"name" varchar(255) NOT NULL,
	"email" varchar(322) NOT NULL UNIQUE,
	"is_verified" boolean DEFAULT false,
	"verification_token" text,
	"verification_token_exp_at" timestamp,
	"password" varchar(66) NOT NULL,
	"reset_token" text,
	"reset_token_exp_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);
