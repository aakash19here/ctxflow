import { options } from "@repo/env/options";
import {
  auth,
  db,
  ratelimit,
  rpc,
  web,
  webRuntimeEnv,
} from "@repo/env/schemas";
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  server: {
    ...db,
    ...ratelimit,
    ...auth,
    ...rpc,
    OPENAI_API_KEY: z.string().min(1),
    GROQ_API_KEY: z.string().min(1),
    EXA_API_KEY: z.string().min(1),
    LLM_MODEL: z.enum(["openai", "groq"]).default("openai"),
    BLOB_READ_WRITE_TOKEN: z.string().min(1).optional(),
    LANGFUSE_PUBLIC_KEY: z.string().min(1).optional(),
    LANGFUSE_SECRET_KEY: z.string().min(1).optional(),
    LANGFUSE_BASE_URL: z.url().optional(),
  },
  client: {
    ...web,
    NEXT_PUBLIC_POSTHOG_KEY: z.string().min(1).optional(),
    NEXT_PUBLIC_POSTHOG_HOST: z.url().default("https://us.i.posthog.com"),
    NEXT_PUBLIC_SENTRY_DSN: z.url().optional(),
    NEXT_PUBLIC_API_URL: z.url().optional(),
  },
  experimental__runtimeEnv: {
    ...webRuntimeEnv,
    NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
    NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST,
    NEXT_PUBLIC_SENTRY_DSN: process.env.NEXT_PUBLIC_SENTRY_DSN,
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  },
  ...options,
});
