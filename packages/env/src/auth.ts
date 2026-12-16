import { createEnv } from "@t3-oss/env-core";
import { options } from "./options";
import { auth } from "./schemas";

export const env = createEnv({
  server: auth,
  runtimeEnv: process.env,
  ...options,
});
