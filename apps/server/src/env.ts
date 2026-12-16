import "dotenv/config";

import { options } from "@repo/env/options";
import { auth, db, ratelimit, rpc } from "@repo/env/schemas";
import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  server: {
    ...db,
    ...ratelimit,
    ...auth,
    ...rpc,
    PORT: z.coerce.number().int().positive().default(3000),
    HTTP_LOGS: z.stringbool().default(false),
    LOG_LEVEL: z
      .enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"])
      .optional(),
    VOYAGE_API_KEY: z.string().min(1),
    EXA_API_KEY: z.string().min(1),
    GROQ_API_KEY: z.string().min(1).optional(),
    BLOB_READ_WRITE_TOKEN: z.string().min(1).optional(),
  },
  runtimeEnv: process.env,
  ...options,
});
