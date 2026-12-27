import type { NextConfig } from "next";
import { assetUrl, ON_PREVIOUS_RELEASE, RELEASE_BASE } from "./lib/downloads";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  async redirects() {
    return [
      // Legacy local installer paths now live on the public GitHub release.
      ...[...ON_PREVIOUS_RELEASE].map((file) => ({ source: `/downloads/${file}`, destination: assetUrl(file), permanent: false })),
      // SpaceEX used to be a disk image.
      { source: "/downloads/SpaceEX.dmg", destination: assetUrl("SpaceEX.zip"), permanent: false },
      {
        source: "/downloads/:file",
        destination: `${RELEASE_BASE}/:file`,
        permanent: false,
      },
      // Older pages whose job is now done by the app list.
      { source: "/ios", destination: "/products", permanent: false },
      { source: "/content", destination: "/category/media-privacy", permanent: false },
      { source: "/api", destination: "/support", permanent: false },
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
    ];
  },
};

export default nextConfig;
