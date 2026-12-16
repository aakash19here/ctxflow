import { vectorStore } from "@repo/rpc";
import { VoyageAIClient } from "voyageai";
import { env } from "../env";

export const client = new VoyageAIClient({
  apiKey: env.VOYAGE_API_KEY,
});

export const findRelevantContent = async (userQuery: string) => {
  const context = await vectorStore.query(userQuery, { topK: 3 });

  if (context.length === 0) {
    return { data: [] };
  }

  const documents = context.map((doc) => doc.content);

  const results = await client.rerank({
    documents,
    model: "rerank-2.5",
    query: userQuery,
    topK: 3,
    returnDocuments: true,
  });

  return results;
};
