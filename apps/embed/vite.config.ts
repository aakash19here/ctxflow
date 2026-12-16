import { resolve } from "path";
import { defineConfig, loadEnv } from "vite";
import { validateEnv } from "./env";

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  validateEnv(loadEnv(mode, process.cwd()));

  return {
    build: {
      lib: {
        entry: resolve(__dirname, "src/embed.ts"),
        name: "CtxFlowWidget",
        fileName: "widget",
        formats: ["es"],
      },
      rollupOptions: {
        output: {
          extend: true,
        },
      },
    },
  };
});
