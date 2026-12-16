import { EMBEDDING_DIMENSIONS } from "@repo/db";
import { env } from "@repo/env/rpc";
import { VoyageAIClient } from "voyageai";

export const EMBEDDING_MODEL = "voyage-3-large";

// Voyage accepts up to 1000 inputs per request; stay well below the
// per-request token limit for ~500 character chunks.
const BATCH_SIZE = 128;

const voyage = new VoyageAIClient({ apiKey: env.VOYAGE_API_KEY });

type InputType = "document" | "query";

const embedBatch = async (input: string[], inputType: InputType) => {
  const response = await voyage.embed({
    input,
    model: EMBEDDING_MODEL,
    inputType,
    outputDimension: EMBEDDING_DIMENSIONS,
  });

  const data = [...(response.data ?? [])].sort(
    (a, b) => (a.index ?? 0) - (b.index ?? 0)
  );

  if (data.length !== input.length || data.some((item) => !item.embedding)) {
    throw new Error("Embedding provider returned an incomplete response");
  }

  return data.map((item) => item.embedding as number[]);
};

/** Embeds chunks for storage. Returns one vector per input, in order. */
export const embedDocuments = async (texts: string[]) => {
  const embeddings: number[][] = [];

  for (let i = 0; i < texts.length; i += BATCH_SIZE) {
    const batch = texts.slice(i, i + BATCH_SIZE);
    embeddings.push(...(await embedBatch(batch, "document")));
  }

  return embeddings;
};

/** Embeds a search query. */
export const embedQuery = async (text: string) => {
  const [embedding] = await embedBatch([text], "query");
  return embedding;
};
