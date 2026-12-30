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
      sha256: "8065f40d7e362ff7cc67b56414cdb8f90ef86e4d4b75838d3a00d9feaa080537",
    },
  },
  spaceex: {
    slug: "spaceex",
    name: "SpaceEX",
    zip: {
      file: "SpaceEX.zip",
      sha256: "431c92785d50f6d4841cf87fa89db1c257a8af957b83f68a9c6cf06b4b0f3f56",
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
      sha256: "18e71037252ce9029438184668a66cdd5844dfb2ae064c109bc64d0074469902",
    },
  },
  jsonlens: {
    slug: "jsonlens",
    name: "JSONLens",
    zip: {
      file: "JSONLens.zip",
      sha256: "331c2bc2c4c8fddd7f6188b18cfe2b9da5bebc53f2f8cdde90764c09f2c24ebf",
    },
  },
  hashcheck: {
    slug: "hashcheck",
    name: "HashCheck",
    zip: {
      file: "HashCheck.zip",
      sha256: "b7a44dfd746477ec687ad47dba0008072ff38dad6f0c825470a86bd50a8eef05",
    },
  },
  timestamp: {
    slug: "timestamp",
    name: "Timestamp",
    zip: {
      file: "Timestamp.zip",
      sha256: "f3a2fc7529cc6d23a5091f6fc87ea62d968209dd83f1f3b63b4a8ae0e05cc8d9",
    },
  },
  subnetmate: {
    slug: "subnetmate",
    name: "SubnetMate",
    zip: {
      file: "SubnetMate.zip",
      sha256: "81f7bb4b28c1ef4159026bd6a7137ec40837e332fa4dced6737e693bba9486bd",
    },
  },
  textdiff: {
    slug: "textdiff",
    name: "TextDiff",
    zip: {
      file: "TextDiff.zip",
      sha256: "a695755a884e818741ec663978ecdbd1b14abe47885b812999ccd88e301fe547",
    },
  },
  datecalc: {
    slug: "datecalc",
    name: "DateCalc",
    zip: {
      file: "DateCalc.zip",
      sha256: "3e925baa4e145cd328ec4760677f103563411423a3b1f2c78b1f7c72297f78a3",
    },
  },
  margincalc: {
    slug: "margincalc",
    name: "MarginCalc",
    zip: {
      file: "MarginCalc.zip",
      sha256: "ad327e1c2f643968fddb9d28ec07f2deb4d04478eab275ad8448e109f2c28497",
    },
  },
  qrforge: {
    slug: "qrforge",
    name: "QRForge",
    zip: {
      file: "QRForge.zip",
      sha256: "c43dd275f1d3d9210b773ca3df53fed1cc2f33d1634187d0769959415b458067",
    },
  },
  imageshrink: {
    slug: "imageshrink",
    name: "ImageShrink",
    zip: {
      file: "ImageShrink.zip",
      sha256: "0ee333f8efab7fcf75181d65d2a126f2902490d17fbd88010123240127d2ef31",
    },
  },
  images2pdf: {
    slug: "images2pdf",
    name: "Images2PDF",
    zip: {
      file: "Images2PDF.zip",
      sha256: "960bf607d6573f910229d239f0e1315466179c0324a329740360ebe6113786cd",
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
