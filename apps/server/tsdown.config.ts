import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: "esm",
  platform: "node",
  target: "node20",
  outDir: "dist",
  clean: true,
  sourcemap: true,
  dts: false,
  // Workspace packages ship raw TypeScript, so they have to be bundled.
  noExternal: [/^@repo\//],
});
