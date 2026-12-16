import { createEnv } from "@t3-oss/env-nextjs";
import { options } from "./options";
import { web, webRuntimeEnv } from "./schemas";

export const env = createEnv({
  client: web,
  experimental__runtimeEnv: webRuntimeEnv,
  ...options,
});
