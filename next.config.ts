import type { NextConfig } from "next";
import { assetUrl, PUBLIC_DOWNLOAD_FILES } from "./lib/downloads";

const nextConfig: NextConfig = {
  output: "standalone",
  reactStrictMode: true,
  async redirects() {
    return [
      // Legacy local installer paths for free-tier Track A apps live on the public GitHub release.
      ...[...PUBLIC_DOWNLOAD_FILES].map((file) => ({ source: `/downloads/${file}`, destination: assetUrl(file), permanent: false })),
      // SpaceEX used to be a disk image.
      { source: "/downloads/SpaceEX.dmg", destination: assetUrl("SpaceEX.zip"), permanent: false },
      // Paid-only apps require a signed order token; send legacy links to /downloads.
      {
        source: "/downloads/:file",
        destination: "/downloads",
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
