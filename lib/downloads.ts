/**
 * Single source of truth for free macOS downloads.
 *
 * All installers are hosted on the public GitHub release (free CDN, no size
 * limits, no bandwidth bill) so the website itself never has to ship binaries.
 * Every link here is a direct download URL that works from any host.
 */

/** The release with the current apps. Upload its files before deploying the site. */
export const RELEASE_TAG = "v2.2.0";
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
      sha256: "dcfd61dbf46846cbab5cc03b715e37a09ed7949753b118142f9450d2168279ba",
    },
  },
  captionwala: {
    slug: "captionwala",
    name: "CaptionWala",
    zip: {
      file: "CaptionWala.zip",
      sha256: "d59399ad120f7699fd1fa085f365196a98b96f4a3f6ea390c8811dbd3706c51b",
    },
  },
  spaceex: {
    slug: "spaceex",
    name: "SpaceEX",
    zip: {
      file: "SpaceEX.zip",
      sha256: "d80e8bb3a68fe072496f9e29cf382fedff50a80f1a443427d462c847a2b61195",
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
      sha256: "37df3261ac402327a31bbb719277c52ebcc047f1fbbc579d9fa138bded52ac24",
    },
  },
  jsonlens: {
    slug: "jsonlens",
    name: "JSONLens",
    zip: {
      file: "JSONLens.zip",
      sha256: "bfe80712be0d212553f78e898d7ec17c7c3175bae77abaac4e8b1fcc4840b2b5",
    },
  },
  hashcheck: {
    slug: "hashcheck",
    name: "HashCheck",
    zip: {
      file: "HashCheck.zip",
      sha256: "bb5e46608711a5d11041f21e4c19a82872ddcb566b353722359d9e01e1aea38a",
    },
  },
  timestamp: {
    slug: "timestamp",
    name: "Timestamp",
    zip: {
      file: "Timestamp.zip",
      sha256: "00567640f61ef24c4bb06666bc08dbf2806a497d6779d9fedb380b6d4113910e",
    },
  },
  subnetmate: {
    slug: "subnetmate",
    name: "SubnetMate",
    zip: {
      file: "SubnetMate.zip",
      sha256: "5a98bdcf5e8752a35e273f485206f783b4a5b4a67acc82df2d178fba9bb09950",
    },
  },
  textdiff: {
    slug: "textdiff",
    name: "TextDiff",
    zip: {
      file: "TextDiff.zip",
      sha256: "afe0cd43e3e035b44b631b51daa867707577ec93a374e84af5505b5fc2d5b167",
    },
  },
  datecalc: {
    slug: "datecalc",
    name: "DateCalc",
    zip: {
      file: "DateCalc.zip",
      sha256: "95395f7ad1ca0e9fe23eb54ebe0d2895b595806f8bb5fa3c9e8761d49f2cef0d",
    },
  },
  margincalc: {
    slug: "margincalc",
    name: "MarginCalc",
    zip: {
      file: "MarginCalc.zip",
      sha256: "aea65594b1d912e8b253c718806e099af047886e06c599b41c0c053c79ee3518",
    },
  },
  qrforge: {
    slug: "qrforge",
    name: "QRForge",
    zip: {
      file: "QRForge.zip",
      sha256: "f8ed0965b12bb2532f1fb9142efe04c12ec9fb8a6664ee04ec82c5e6d549f9b2",
    },
  },
  imageshrink: {
    slug: "imageshrink",
    name: "ImageShrink",
    zip: {
      file: "ImageShrink.zip",
      sha256: "a9ed7be45be88bf0afdfef8ecd87ce9b390875ce1a0a7b3014456e4fb140ed19",
    },
  },
  images2pdf: {
    slug: "images2pdf",
    name: "Images2PDF",
    zip: {
      file: "Images2PDF.zip",
      sha256: "3cf4a3f2141813e05b33fe5a470aa563195a2f15ed5a5fd85053f41d85557c6e",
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

/**
 * What macOS asks a person to do when they downloaded the file themselves. We never ask anyone to
 * remove Apple's security marks; they allow the app once in System Settings instead.
 */
export function unblockHelpFor(slug: string): string {
  const name = DOWNLOADS[slug]?.name ?? "App";
  return `Open ${name} once, close the warning, then open System Settings, choose Privacy & Security and click Open Anyway. You only do this once.`;
}
