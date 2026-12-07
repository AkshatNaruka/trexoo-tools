/**
 * Single source of truth for free macOS downloads.
 *
 * All installers are hosted on the public GitHub release (free CDN, no size
 * limits, no bandwidth bill) so the website itself never has to ship binaries.
 * Every link here is a direct download URL that works from any host.
 */

export const RELEASE_TAG = "v2.0.0";
export const RELEASE_REPO = "AkshatNaruka/trexoo-tools";
export const RELEASE_PAGE = `https://github.com/${RELEASE_REPO}/releases/tag/${RELEASE_TAG}`;
export const RELEASE_LATEST = `https://github.com/${RELEASE_REPO}/releases/latest`;
export const RELEASE_BASE = `${RELEASE_PAGE.replace("/tag/", "/download/")}`;

export interface ReleaseAsset {
  /** Asset file name inside the GitHub release. */
  file: string;
  /** sha256 of the asset, published in SHA256SUMS.txt. */
  sha256: string;
}

export interface ToolDownload {
  slug: string;
  name: string;
  /** DMG drag-to-Applications installer, when one is built. */
  dmg?: ReleaseAsset;
  /** Zipped .app bundle (portable, works with the curl installer). */
  zip: ReleaseAsset;
}

export const DOWNLOADS: Record<string, ToolDownload> = {
  spaceex: {
    slug: "spaceex",
    name: "SpaceEX",
    dmg: {
      file: "SpaceEX.dmg",
      sha256: "11d7cbc9c6a038caa5d11fcc21a4c577a1199039e964bce7318e2e00341a9f19",
    },
    zip: {
      file: "SpaceEX.zip",
      sha256: "c45f472b152a47d6203955a1529e310ddd4b0f03393c98fae47a0fa59ff6d699",
    },
  },
  notchly: {
    slug: "notchly",
    name: "Notchly",
    dmg: {
      file: "Notchly-1.1.0.dmg",
      sha256: "40a99fab95fbd2031e928bcb271f3083f4b4c63a699096070b67ff2d7793d590",
    },
    zip: {
      file: "Notchly.zip",
      sha256: "d54f0cdcbc49ff955bd7b0b4a53d27c84f348dbb434768e6f2fad0f228af0da6",
    },
  },
  portpilot: {
    slug: "portpilot",
    name: "PortPilot",
    zip: {
      file: "PortPilot.zip",
      sha256: "4649d278b25359d2d46aaa9dc73a154da35d2df3694e99d3bc13caf5b6ba7a9c",
    },
  },
  jsonlens: {
    slug: "jsonlens",
    name: "JSONLens",
    zip: {
      file: "JSONLens.zip",
      sha256: "b4c296081dffbe4ebdb7edeb05930eb9397afe86b2ba42b9ed4545440431292a",
    },
  },
  hashcheck: {
    slug: "hashcheck",
    name: "HashCheck",
    zip: {
      file: "HashCheck.zip",
      sha256: "65039b25b04143ee6cfc94a8ecb7389b1ac941ad69034713ccbecfcc651cbf30",
    },
  },
  timestamp: {
    slug: "timestamp",
    name: "Timestamp",
    zip: {
      file: "Timestamp.zip",
      sha256: "1e50691f7ffbfce930cb902001afa5248458dffff327e46a6f3bf654e53e109d",
    },
  },
  subnetmate: {
    slug: "subnetmate",
    name: "SubnetMate",
    zip: {
      file: "SubnetMate.zip",
      sha256: "9bb326014b1783aa191c731cb1361abf8e89424757eebfc076d0802ba132b3ba",
    },
  },
  textdiff: {
    slug: "textdiff",
    name: "TextDiff",
    zip: {
      file: "TextDiff.zip",
      sha256: "7c2c83e01e38040e883573367a8da59cb6ddba87ff8490879f3685d0b69214b2",
    },
  },
  datecalc: {
    slug: "datecalc",
    name: "DateCalc",
    zip: {
      file: "DateCalc.zip",
      sha256: "3a9748898e81ab25337f260750e9441d1b469282005ab02c6d9d1018c4632e94",
    },
  },
  margincalc: {
    slug: "margincalc",
    name: "MarginCalc",
    zip: {
      file: "MarginCalc.zip",
      sha256: "ad1d0719e6db8ffcd054e66238e79c4fc9ddb8687b53598f5d7ddc8f6c1fc7bc",
    },
  },
  qrforge: {
    slug: "qrforge",
    name: "QRForge",
    zip: {
      file: "QRForge.zip",
      sha256: "8c6fd4031afb357bb43d504479826067380396c4f0385e0ca24a6657f0b64ea3",
    },
  },
  imageshrink: {
    slug: "imageshrink",
    name: "ImageShrink",
    zip: {
      file: "ImageShrink.zip",
      sha256: "a3075eeb7ff5cc47a24ca62f3a986bf80e196b8ced664012504e329b2d77f066",
    },
  },
  images2pdf: {
    slug: "images2pdf",
    name: "Images2PDF",
    zip: {
      file: "Images2PDF.zip",
      sha256: "6df41305cca7b4691e41a5bb54af0716b0a93d47fe8ed62f9dbb02d3bc467137",
    },
  },
};

export const SHA256SUMS_URL = `${RELEASE_BASE}/SHA256SUMS.txt`;

/** Direct download URL for a release asset. */
export function assetUrl(file: string): string {
  return `${RELEASE_BASE}/${file}`;
}

/**
 * Primary free download URL for a tool: the DMG installer when available,
 * otherwise the zipped .app bundle.
 */
export function downloadUrlFor(slug: string): string {
  const tool = DOWNLOADS[slug];
  if (!tool) return RELEASE_LATEST;
  return assetUrl((tool.dmg ?? tool.zip).file);
}

/** Zipped .app bundle URL (used by install.sh and manual installs). */
export function zipUrlFor(slug: string): string {
  const tool = DOWNLOADS[slug];
  if (!tool) return RELEASE_LATEST;
  return assetUrl(tool.zip.file);
}

/** The one-line installer command shown on the site. */
export function curlCommandFor(slug: string): string {
  return `curl -fsSL https://raw.githubusercontent.com/${RELEASE_REPO}/${RELEASE_TAG}/install.sh | bash -s ${slug}`;
}

export const INSTALL_SCRIPT_URL = `https://raw.githubusercontent.com/${RELEASE_REPO}/${RELEASE_TAG}/install.sh`;
export const SITE_INSTALL_SCRIPT_URL = "https://mac.everytools.top/install.sh";
