/**
 * Single source of truth for free macOS downloads.
 *
 * All installers are hosted on the public GitHub release (free CDN, no size
 * limits, no bandwidth bill) so the website itself never has to ship binaries.
 * Every link here is a direct download URL that works from any host.
 */

/** The release with the current apps. Upload its files before deploying the site. */
export const RELEASE_TAG = "v2.3.0";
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

/** Public Track A archives served directly without a purchase token. */
export const PUBLIC_DOWNLOAD_FILES = new Set([
  "SpaceEX.zip",
  "ImageShrink.zip",
  "QRForge.zip",
  "JSONLens.zip",
  "TextDiff.zip",
  "Notchly.zip",
]);

/** Files that still live on an earlier release. */
export const ON_PREVIOUS_RELEASE = new Set<string>();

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
      sha256: "d8d3e2d3e3a454bbf30b37ab74d1db0c476ac43af427289b7ed3c068b7e12d1d",
    },
  },
  spaceex: {
    slug: "spaceex",
    name: "SpaceEX",
    zip: {
      file: "SpaceEX.zip",
      sha256: "b0500e5dd0d550383cae9c56b886a18af93786343d4173d9999ce4fefab80c37",
    },
  },
  notchly: {
    slug: "notchly",
    name: "Notchly",
    zip: {
      file: "Notchly.zip",
      sha256: "45da4eafd0804027dd448d9dbc24dbef120795d4b84067b43f68adc3e60dfaf2",
    },
  },
  portpilot: {
    slug: "portpilot",
    name: "PortPilot",
    zip: {
      file: "PortPilot.zip",
      sha256: "b4b435f9428d8fd3e72282b2993e403c4f2c802ec24dd2c606845840f3de163d",
    },
  },
  jsonlens: {
    slug: "jsonlens",
    name: "JSONLens",
    zip: {
      file: "JSONLens.zip",
      sha256: "f0337487a0f72b0cc802f50d3f7068ec670c136bc18adb1053561013ca3bedc4",
    },
  },
  hashcheck: {
    slug: "hashcheck",
    name: "HashCheck",
    zip: {
      file: "HashCheck.zip",
      sha256: "f41d8e398fcb8ea5bee1d180de96667e705041d4bbc4925f2ea097cf279ae301",
    },
  },
  timestamp: {
    slug: "timestamp",
    name: "Timestamp",
    zip: {
      file: "Timestamp.zip",
      sha256: "de5b30aa3a317d825e99acb2ba8c9ba1d6a1aaeceec8d912e6fd5462ee72efad",
    },
  },
  subnetmate: {
    slug: "subnetmate",
    name: "SubnetMate",
    zip: {
      file: "SubnetMate.zip",
      sha256: "a06c5552980ce762f17a57e871b5b7f93798a8691398db6703ad2e47bd5d3e92",
    },
  },
  textdiff: {
    slug: "textdiff",
    name: "TextDiff",
    zip: {
      file: "TextDiff.zip",
      sha256: "38e7c273fa4f9711271eaa6b75296e54fe8e13348e3231f15a81e5df59b33a28",
    },
  },
  datecalc: {
    slug: "datecalc",
    name: "DateCalc",
    zip: {
      file: "DateCalc.zip",
      sha256: "67bcc534bc09a120beedaed8e75969cfef51143ca4f0b57d00f0c7cb9a0c82a1",
    },
  },
  margincalc: {
    slug: "margincalc",
    name: "MarginCalc",
    zip: {
      file: "MarginCalc.zip",
      sha256: "c8203ed1d3d92123d4b50c3fe5846cb732d2d20041cdfab65435ec543cec78e9",
    },
  },
  qrforge: {
    slug: "qrforge",
    name: "QRForge",
    zip: {
      file: "QRForge.zip",
      sha256: "35f5693869d062b6bb401ab357c7e5f52e0c1ce718271f8a5672a7e144491d66",
    },
  },
  imageshrink: {
    slug: "imageshrink",
    name: "ImageShrink",
    zip: {
      file: "ImageShrink.zip",
      sha256: "6d0f90ab84f3350c83c8c5d8b639e235cfc32a29049c29936770260d847c67a4",
    },
  },
  images2pdf: {
    slug: "images2pdf",
    name: "Images2PDF",
    zip: {
      file: "Images2PDF.zip",
      sha256: "d00e707008541e9df79926551a5e023ef12f103f06ca1f9af56d2d11d9ccb299",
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
