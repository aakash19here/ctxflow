CREATE EXTENSION IF NOT EXISTS vector;--> statement-breakpoint
CREATE TABLE "embedding" (
	"id" text PRIMARY KEY NOT NULL,
	"source_name" text NOT NULL,
	"content" text NOT NULL,
	"metadata" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"embedding" vector(1024) NOT NULL,
	"created_at" timestamp NOT NULL
);
--> statement-breakpoint
CREATE INDEX "embedding_source_name_idx" ON "embedding" USING btree ("source_name");--> statement-breakpoint
CREATE INDEX "embedding_vector_idx" ON "embedding" USING hnsw ("embedding" vector_cosine_ops);