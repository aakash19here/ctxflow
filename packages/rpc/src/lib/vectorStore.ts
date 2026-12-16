import { env } from "@repo/env/rpc";
import { Index } from "@upstash/vector";

export const index = new Index({
  url: env.UPSTASH_VECTOR_REST_URL,
  token: env.UPSTASH_VECTOR_REST_TOKEN,
}) as Index;
