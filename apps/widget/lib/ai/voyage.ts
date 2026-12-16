import { VoyageAIClient } from "voyageai";
import { env } from "@/env";

export const client = new VoyageAIClient({
  apiKey: env.VOYAGE_API_KEY,
});
