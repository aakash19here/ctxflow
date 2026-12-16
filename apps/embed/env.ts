import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

const client = {
  VITE_WIDGET_URL: z.url(),
};

export type EmbedEnv = {
  readonly [K in keyof typeof client]: z.infer<(typeof client)[K]>;
};

export function validateEnv(runtimeEnv: Record<string, string>) {
  return createEnv({
    clientPrefix: "VITE_",
    client,
    runtimeEnv,
    emptyStringAsUndefined: true,
    skipValidation: process.env.SKIP_ENV_VALIDATION === "true",
  });
}
