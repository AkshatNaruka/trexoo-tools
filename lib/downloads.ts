/**
 * Single source of truth for free macOS downloads.
 *
 * All installers are hosted on the public GitHub release (free CDN, no size
 * limits, no bandwidth bill) so the website itself never has to ship binaries.
 * Every link here is a direct download URL that works from any host.
 */

/** The release with the redesigned tools. Upload its files before deploying the site. */
export const RELEASE_TAG = "v2.1.0";
/** Notchly did not change, so it stays on the earlier release. */
const PREVIOUS_RELEASE_TAG = "v2.0.0";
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

/** Files that still live on the earlier release. */
export const ON_PREVIOUS_RELEASE = new Set(["Notchly-1.1.0.dmg", "Notchly.zip"]);

export interface ToolDownload {
  slug: string;
  name: string;
  /** DMG drag-to-Applications installer, when one is built. */
  dmg?: ReleaseAsset;
  /** Zipped .app bundle (portable, works with the curl installer). */
  zip: ReleaseAsset;
}

export const DOWNLOADS: Record<string, ToolDownload> = {
  // Not uploaded yet. Update the checksum if the app is packaged again before release.
  glowcue: {
    slug: "glowcue",
    name: "GlowCue",
    zip: {
      file: "GlowCue.zip",
      sha256: "f6d016f6af448636fd484d3016291bc2ea60a0cb85d1214f9b27d25946aedb6b",
    },
  },
  spaceex: {
    slug: "spaceex",
    name: "SpaceEX",
    zip: {
      file: "SpaceEX.zip",
      sha256: "baab3a3faadd97bed5f549e4f074e5d502c62b902b785e806b2a0b263e696636",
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
      sha256: "4e2c6816d4dfcf773e8a9a6fc399c51b010ca0e459ddfe5bcfaa7c1314fc283a",
    },
  },
  jsonlens: {
    slug: "jsonlens",
    name: "JSONLens",
    zip: {
      file: "JSONLens.zip",
      sha256: "fc6e3450c447d429376923e55bf02bae374675d2dfe792cf60ab0c057094c2df",
    },
  },
  hashcheck: {
    slug: "hashcheck",
    name: "HashCheck",
    zip: {
      file: "HashCheck.zip",
      sha256: "729207c305df7d0d928f8aafae8d9c30a3623be89f30d593615b59342b683197",
    },
  },
  timestamp: {
    slug: "timestamp",
    name: "Timestamp",
    zip: {
      file: "Timestamp.zip",
      sha256: "f9ff048ddea700ca0afd7e2cec94941ab9c0f7d2fd964e2d7f6cba7e10cf38fb",
    },
  },
  subnetmate: {
    slug: "subnetmate",
    name: "SubnetMate",
    zip: {
      file: "SubnetMate.zip",
      sha256: "0b224c0676fc7e10705352261c4104db605a718562c2121e79b858bba22b2084",
    },
  },
  textdiff: {
    slug: "textdiff",
    name: "TextDiff",
    zip: {
      file: "TextDiff.zip",
      sha256: "5201dd284699238878ef84a2f64dad27cb5dcb761658b12729c45b895150014d",
    },
  },
  datecalc: {
    slug: "datecalc",
    name: "DateCalc",
    zip: {
      file: "DateCalc.zip",
      sha256: "1b1d4573b61518e00192a956623e3b92174c32e5bf641fc13ebaecfc42997654",
    },
  },
  margincalc: {
    slug: "margincalc",
    name: "MarginCalc",
    zip: {
      file: "MarginCalc.zip",
      sha256: "33fdcc3def99f202db2c39c609c658f92d607fec03a1b8aca0b635393b62c4ea",
    },
  },
  qrforge: {
    slug: "qrforge",
    name: "QRForge",
    zip: {
      file: "QRForge.zip",
      sha256: "13d87e34722491dd00962089c98ca51684346298602e789b5b7cdb70f1ddcadb",
    },
  },
  imageshrink: {
    slug: "imageshrink",
    name: "ImageShrink",
    zip: {
      file: "ImageShrink.zip",
      sha256: "9ab8436a848f0069f49b835ccb35aa25718370191949bf4693f8a1e0733322af",
    },
  },
  images2pdf: {
    slug: "images2pdf",
    name: "Images2PDF",
    zip: {
      file: "Images2PDF.zip",
      sha256: "2d09a99648b03b6bfde943152ea649ff9f5cf6be8f496c171ac3405ad720b905",
    },
  },
};

export const SHA256SUMS_URL = `${RELEASE_BASE}/SHA256SUMS.txt`;

/** Direct download URL for a release asset. */
export function assetUrl(file: string): string {
  const base = ON_PREVIOUS_RELEASE.has(file) ? RELEASE_BASE.replace(RELEASE_TAG, PREVIOUS_RELEASE_TAG) : RELEASE_BASE;
  return `${base}/${file}`;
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

export const INSTALL_SCRIPT_URL = "https://mac.everytools.top/install.sh";

/**
 * The one line that installs an app. curl does not add the quarantine mark a browser adds,
 * so macOS opens the app without a warning. The script checks the checksum first.
 */
export function curlCommandFor(slug: string): string {
  return `curl -fsSL ${INSTALL_SCRIPT_URL} | bash -s ${slug}`;
}

/** For people who downloaded the file themselves: takes the quarantine mark off one app. */
export function unblockCommandFor(slug: string): string {
  return `xattr -dr com.apple.quarantine /Applications/${DOWNLOADS[slug]?.name ?? "App"}.app`;
}
