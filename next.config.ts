import type { NextConfig } from "next";
import { RELEASE_BASE } from "./lib/downloads";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      // Legacy local installer paths now live on the public GitHub release.
      {
        source: "/downloads/:file",
        destination: `${RELEASE_BASE}/:file`,
        permanent: false,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/products/:slug",
        destination: "/:slug",
      },
      {
        source: "/ios/:slug",
        destination: "/:slug",
      },
      {
        source: "/ios",
        destination: "/products",
      },
    ];
  },
};

export default nextConfig;
