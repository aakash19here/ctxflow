import { options } from "@repo/env/options";
import { web, webRuntimeEnv } from "@repo/env/schemas";
import { createEnv } from "@t3-oss/env-nextjs";
import { z } from "zod";

export const env = createEnv({
  client: {
    ...web,
    NEXT_PUBLIC_WIDGET_URL: z.url(),
    NEXT_PUBLIC_CHAT_URL: z.url().optional(),
  },
  experimental__runtimeEnv: {
    ...webRuntimeEnv,
    NEXT_PUBLIC_WIDGET_URL: process.env.NEXT_PUBLIC_WIDGET_URL,
    NEXT_PUBLIC_CHAT_URL: process.env.NEXT_PUBLIC_CHAT_URL,
  },
  ...options,
});
