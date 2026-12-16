import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  images: {
    qualities: [75],
  },
  partialPrefetching: true,
  // Page URLs end in a slash, as in the site structure: /services/, /about/.
  trailingSlash: true,
  // Pages from the previous site, sent to where their content now lives.
  async redirects() {
    return [
      { source: "/approach", destination: "/how-we-work/", permanent: false },
      { source: "/partnerships", destination: "/about/#partner", permanent: false },
      { source: "/investors", destination: "/about/", permanent: false },
    ];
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
