import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export: `next build` writes plain HTML/CSS/JS to out/.
  // Cache Components (PPR) and Partial Prefetching are not supported in
  // export mode, so they stay off.
  output: "export",
  images: {
    // The next/image optimizer needs a server; export serves files as-is.
    unoptimized: true,
    remotePatterns: [{ protocol: "https", hostname: "placehold.co" }],
  },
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
