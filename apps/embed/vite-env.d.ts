/// <reference types="vite/client" />

import type { EmbedEnv } from "./env";

declare global {
  interface ImportMetaEnv extends EmbedEnv {}
}
