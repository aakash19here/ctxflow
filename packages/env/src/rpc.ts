import { createEnv } from "@t3-oss/env-core";
import { options } from "./options";
import { rpc } from "./schemas";

export const env = createEnv({
  server: rpc,
  runtimeEnv: process.env,
  ...options,
});
