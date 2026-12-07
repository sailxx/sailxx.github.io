import type { NextConfig } from "next";

const pages = process.env.NEXT_PUBLIC_GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: pages ? "export" : undefined,
  trailingSlash: pages,
  pageExtensions: pages ? ["ts", "tsx"] : ["ts", "tsx", "local.ts"],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
