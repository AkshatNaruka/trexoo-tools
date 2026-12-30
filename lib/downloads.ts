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
      sha256: "f7e67f6fdf99d76424f18cb7b6a2b8b7b843250b7ed59b5d4cd3eb8551902c6f",
    },
  },
  spaceex: {
    slug: "spaceex",
    name: "SpaceEX",
    zip: {
      file: "SpaceEX.zip",
      sha256: "7b59627d334098f85b149cf62e3c087826da138345cfc2f607adc138f0ab6aac",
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
      sha256: "3c23fc80c7cc714061f6e842bd2675bc4837373af16d24d0410eedc4b760bba3",
    },
  },
  jsonlens: {
    slug: "jsonlens",
    name: "JSONLens",
    zip: {
      file: "JSONLens.zip",
      sha256: "b300f3bb9a16febca99e5f1119521bf93c58bf54b527d9edcf6e50664965c031",
    },
  },
  hashcheck: {
    slug: "hashcheck",
    name: "HashCheck",
    zip: {
      file: "HashCheck.zip",
      sha256: "f482903745288951540b47b0929caba5b434ee0e1a549c22aeb4e6bdd73eafe5",
    },
  },
  timestamp: {
    slug: "timestamp",
    name: "Timestamp",
    zip: {
      file: "Timestamp.zip",
      sha256: "5c04210e4d103d5ececcb20ea9074d51e45311d9d1d9c0ddc1d73b75f8102a94",
    },
  },
  subnetmate: {
    slug: "subnetmate",
    name: "SubnetMate",
    zip: {
      file: "SubnetMate.zip",
      sha256: "94319d5811aa40bb5d8ecc01668a568c23d0f6ff996901d4b00213ead1e5cfd0",
    },
  },
  textdiff: {
    slug: "textdiff",
    name: "TextDiff",
    zip: {
      file: "TextDiff.zip",
      sha256: "d06141e210c1bdeb6dbc663657ead64b10932e58ba68245db8e1d043c7f7b39c",
    },
  },
  datecalc: {
    slug: "datecalc",
    name: "DateCalc",
    zip: {
      file: "DateCalc.zip",
      sha256: "013c03792b79821a4b1c25a3df0d92bc01a1647b5b30f65121d9cda150afa372",
    },
  },
  margincalc: {
    slug: "margincalc",
    name: "MarginCalc",
    zip: {
      file: "MarginCalc.zip",
      sha256: "23cb06973538511a4482c717c9fb997a8af4a5b5e51339f01bf0a76303d9defd",
    },
  },
  qrforge: {
    slug: "qrforge",
    name: "QRForge",
    zip: {
      file: "QRForge.zip",
      sha256: "cc27b9c12bd2b746cb0451b031af9132b0b4b94eb36cb36f852c399b57c64991",
    },
  },
  imageshrink: {
    slug: "imageshrink",
    name: "ImageShrink",
    zip: {
      file: "ImageShrink.zip",
      sha256: "e774890422a9cb32ddd35fe168c89679f5bd2fa3837fc9241465d0b20314c624",
    },
  },
  images2pdf: {
    slug: "images2pdf",
    name: "Images2PDF",
    zip: {
      file: "Images2PDF.zip",
      sha256: "13367cdf0eeaf02acfdce8e556a1b76199e11b7934ffa25b433ed33381e64f21",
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
