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
      sha256: "a1b760730959f0cd1e4c6cdeffa6a85571378bd1413524454e77f408d5553202",
    },
  },
  spaceex: {
    slug: "spaceex",
    name: "SpaceEX",
    zip: {
      file: "SpaceEX.zip",
      sha256: "40510a5983d63caf2a9b2316313fccb226159b4bc250e71420018f7dc6fafb59",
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
      sha256: "bfb370e3d08a957c8700801fd21ccb07af8aebde247b72ba1e18a7b63767d238",
    },
  },
  jsonlens: {
    slug: "jsonlens",
    name: "JSONLens",
    zip: {
      file: "JSONLens.zip",
      sha256: "0e61ef6f411e1b5fe4943b41555e4dc48c10e66f2d13104a40072f229a8d9fe5",
    },
  },
  hashcheck: {
    slug: "hashcheck",
    name: "HashCheck",
    zip: {
      file: "HashCheck.zip",
      sha256: "f74efe3c1ef537690a7b7e15303ec91a176cc33180b78578f7fb573f6e6acdd0",
    },
  },
  timestamp: {
    slug: "timestamp",
    name: "Timestamp",
    zip: {
      file: "Timestamp.zip",
      sha256: "b2eb31ad7e7b3d6b51184360693d0afb2f2ac3365448c864cf6e55bd4c233c4e",
    },
  },
  subnetmate: {
    slug: "subnetmate",
    name: "SubnetMate",
    zip: {
      file: "SubnetMate.zip",
      sha256: "fcda2f919883db5a8e8d7a00008ef2c24480f105a7b0dae6512bec6be749508d",
    },
  },
  textdiff: {
    slug: "textdiff",
    name: "TextDiff",
    zip: {
      file: "TextDiff.zip",
      sha256: "e70601cf8e4b7213232ff62cad415c3c0eef673fc89ff0f59dac4a850840a89e",
    },
  },
  datecalc: {
    slug: "datecalc",
    name: "DateCalc",
    zip: {
      file: "DateCalc.zip",
      sha256: "516d49874c608a5f15072a486a631276693d326cb64df88c68aed87defdc0b65",
    },
  },
  margincalc: {
    slug: "margincalc",
    name: "MarginCalc",
    zip: {
      file: "MarginCalc.zip",
      sha256: "92fb202c561bb8be3f69e6d24904ed288799bca8a1d7120c86606c8f8bf707aa",
    },
  },
  qrforge: {
    slug: "qrforge",
    name: "QRForge",
    zip: {
      file: "QRForge.zip",
      sha256: "42ff53678f2f9f7cb22067ec6743aba69848d724f4cfe3f64cab0cc6181746ef",
    },
  },
  imageshrink: {
    slug: "imageshrink",
    name: "ImageShrink",
    zip: {
      file: "ImageShrink.zip",
      sha256: "dfd994457e563cbbd71ec0cb46c8504d8cde0715479036ae0d08bcd71f7cccd5",
    },
  },
  images2pdf: {
    slug: "images2pdf",
    name: "Images2PDF",
    zip: {
      file: "Images2PDF.zip",
      sha256: "e3f25278598fbdffbc8909cc44e351c2b8214064641bc97c3c350c0a10a32255",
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
