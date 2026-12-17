CREATE TABLE "listings" (
	"id" serial PRIMARY KEY,
	"title" text NOT NULL,
	"description" text NOT NULL,
	"price" text NOT NULL,
	"createdAt" timestamp DEFAULT now() NOT NULL
);
