import { env } from "@repo/env/rpc";
import FirecrawlApp from "@mendable/firecrawl-js";

export const firecrawl = new FirecrawlApp({
  apiKey: env.FIRECRAWL_API_KEY,
});
