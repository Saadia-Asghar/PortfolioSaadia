import type { NextConfig } from "next";

const pagesBase = process.env.GITHUB_PAGES === "true" ? "/PortfolioSaadia" : "";

const nextConfig: NextConfig = {
  output: "export",
  ...(pagesBase ? { basePath: pagesBase, assetPrefix: pagesBase } : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: pagesBase,
  },
  images: { unoptimized: true },
  trailingSlash: true,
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
