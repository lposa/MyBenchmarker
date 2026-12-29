import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  sassOptions: {
    // Makes the shared variables available in every .scss file.
    additionalData: `@use "@/styles/variables" as *;`,
  },
};

export default nextConfig;
