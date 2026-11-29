import type { NextConfig } from "next";

const cloudFrontOrigin = process.env.NEXT_PUBLIC_CLOUD_FRONT?.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: cloudFrontOrigin ? [new URL(`${cloudFrontOrigin}/**`)] : [],
  },
};

export default nextConfig;
