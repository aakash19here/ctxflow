import { startActiveObservation } from "@langfuse/tracing";
import { vectorStore } from "@repo/rpc";
import { client } from "./voyage";
import { RerankResponse } from "voyageai/api";

const fallback = {
  data: [],
} satisfies RerankResponse;

export const findRelevantContent = (userQuery: string) =>
  startActiveObservation(
    "knowledge-base-search",
    async (observation) => {
      observation.update({ input: { query: userQuery } });

      const { results, error } = await retrieve(userQuery);

      observation.update({
        output: results.data?.map((chunk) => chunk.document),
        metadata: { chunkCount: results.data?.length ?? 0 },
        ...(error
          ? { level: "ERROR" as const, statusMessage: String(error) }
          : {}),
      });

      return results;
    },
    { asType: "retriever" }
  );

const retrieve = async (
  userQuery: string
): Promise<{ results: RerankResponse; error?: unknown }> => {
  try {
    const context = await vectorStore.query(userQuery, { topK: 5 });

    if (context.length === 0) {
      return { results: fallback };
    }

    const documents = context.map((doc) => doc.content);

    const results = await client.rerank({
      documents,
      model: "rerank-2.5",
      query: userQuery,
      topK: 3,
      returnDocuments: true,
    });

    // If the reranker returns nothing, fall back to the raw context.
    if (!results.data || results.data.length === 0) {
      return {
        results: {
          data: documents.map((document, index) => ({
            index,
            document,
          })),
        } satisfies RerankResponse,
      };
    }

    return { results };
  } catch (error) {
    return { results: fallback, error };
  }
};
