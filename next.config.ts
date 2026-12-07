import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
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
