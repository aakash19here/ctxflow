import type { NextConfig } from "next";
import "./src/env";

const nextConfig: NextConfig = {
  transpilePackages: ["@repo/ui", "@repo/env"],
  serverExternalPackages: ["@shikijs/transformers", "shiki"],
};

export default nextConfig;
