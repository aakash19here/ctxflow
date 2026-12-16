import { cosineDistance, db, embedding, eq, sql } from "@repo/db";
import { embedDocuments, embedQuery } from "./embeddings";

export type VectorDocument = {
  id: string;
  content: string;
  metadata?: Record<string, unknown>;
};

export type QueryResult = {
  id: string;
  content: string;
  metadata: Record<string, unknown>;
  score: number;
};

export const vectorStore = {
  /**
   * Embeds the documents and replaces everything stored for `sourceName`
   * with them.
   */
  async upsert(sourceName: string, documents: VectorDocument[]) {
    const docs = documents.filter((doc) => doc.content.trim().length > 0);
    const vectors = await embedDocuments(docs.map((doc) => doc.content));

    await db.transaction(async (tx) => {
      await tx.delete(embedding).where(eq(embedding.sourceName, sourceName));

      if (docs.length === 0) {
        return;
      }

      await tx.insert(embedding).values(
        docs.map((doc, i) => ({
          id: doc.id,
          sourceName,
          content: doc.content,
          metadata: doc.metadata ?? {},
          embedding: vectors[i],
        }))
      );
    });
  },

  /** Returns the `topK` chunks most similar to `query`, best first. */
  async query(query: string, { topK = 5 }: { topK?: number } = {}) {
    const queryEmbedding = await embedQuery(query);
    // Order by raw distance (ascending) so Postgres can use the HNSW index.
    const distance = cosineDistance(embedding.embedding, queryEmbedding);

    const rows = await db
      .select({
        id: embedding.id,
        content: embedding.content,
        metadata: embedding.metadata,
        score: sql<number>`1 - (${distance})`,
      })
      .from(embedding)
      .orderBy(distance)
      .limit(topK);

    return rows satisfies QueryResult[];
  },

  async deleteBySource(sourceName: string) {
    await db.delete(embedding).where(eq(embedding.sourceName, sourceName));
  },
};
