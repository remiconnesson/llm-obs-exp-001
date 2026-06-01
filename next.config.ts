import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // @open-observe/sdk ships raw TypeScript (main → ./src/index.ts) and is
  // linked from a local clone, so Next must transpile it rather than treat
  // it as a precompiled node_modules dep.
  transpilePackages: ["@open-observe/sdk"],
};

export default nextConfig;
