import { createEnv } from "@t3-oss/env-core";
import { options } from "./options";
import { ratelimit } from "./schemas";

export const env = createEnv({
  server: ratelimit,
  runtimeEnv: process.env,
  ...options,
});
