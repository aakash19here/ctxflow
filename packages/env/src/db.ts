import { createEnv } from "@t3-oss/env-core";
import { options } from "./options";
import { db } from "./schemas";

export const env = createEnv({
  server: db,
  runtimeEnv: process.env,
  ...options,
});
