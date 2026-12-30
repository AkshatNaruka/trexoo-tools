import { curlCommandFor, downloadUrlFor } from "@/lib/downloads";
import { TOOL_COPY, type ToolCopy } from "@/lib/tool-copy";

/**
 * The catalogue. Names, prices and Dodo products live here; the words on each page live in tool-copy.ts.
 */
export interface Product {
  slug: string;
  name: string;
  tagline: string;
  /** The job in one line, for lists. */
  line: string;
  category: "Developer Tools" | "Calculators" | "Media & Privacy" | "File & Documents" | "macOS Utilities";
  platform: "macOS";
  priceUSD: number;
  dodoProductId: string;
  hostedCheckoutUrl: string;
  icon: string;
  heroBadge: string;
  description: string;
  problemStatement: string;
  solutionStatement: string;
  keyFeatures: string[];
  techStack: string;
  downloadUrl: string;
  appStoreUrl?: string;
  terminalCommand: string;
  image?: string;
  /** Public preview only. No checkout, install or download until released. */
  draft?: boolean;
  /** Free tier with offline Pro key upgrade, or one-time purchase with no free download. */
  accessModel: "free-pro" | "paid-only";
  /** The app checks an offline Ed25519 license key. */
  requiresKey?: boolean;
  /** Dodo makes and emails the key itself, because the app checks keys with Dodo. */
  keyFromDodo?: boolean;
  /** Shown on the checkout page instead of the form. Nobody can pay while this is set. */
  paused?: string;
  /** A set: the slugs of the apps in it. The buyer gets one key for each. */
  includes?: string[];
  /** Set for every tool that uses the shared product page. Notchly has its own. */
  copy?: ToolCopy;
}

export interface ProductFAQ {
  question: string;
  answer: string;
}

function tool(slug: string, name: string, category: Product["category"], priceUSD: number, dodoProductId: string, icon: string): Product {
  const copy = TOOL_COPY[slug];
  return {
    slug,
    name,
    tagline: copy.headline,
    line: copy.headline,
    category,
    platform: "macOS",
    priceUSD,
    dodoProductId,
    hostedCheckoutUrl: `https://checkout.dodopayments.com/buy/${dodoProductId}?quantity=1`,
    icon,
    heroBadge: category,
    description: copy.lead,
    problemStatement: "",
    solutionStatement: copy.lead,
    keyFeatures: copy.features.map((f) => `${f.title}: ${f.text}`),
    techStack: "macOS",
    downloadUrl: copy.accessModel === "free-pro" ? downloadUrlFor(slug) : `https://mac.everytools.top/${slug}#buy`,
    terminalCommand: copy.accessModel === "free-pro" ? curlCommandFor(slug) : "",
    image: `/images/shots/${slug}.webp`,
    accessModel: copy.accessModel,
    requiresKey: true,
    copy
  };
}

/** In the order the shop shows them. */
export const PRODUCTS: Product[] = [
  tool("imageshrink", "ImageShrink", "Media & Privacy", 9.99, "pdt_0NtaFopNYIV1pLDEKKrZK", "file-image"),
  tool("spaceex", "SpaceEX", "macOS Utilities", 9.99, "pdt_0NtaFo50zyGzOP3XTRr9T", "hard-drive"),
  tool("captionwala", "CaptionWala", "Media & Privacy", 9.99, "pdt_0Nv350h9B78v9iRbmAKnz", "captions"),
  {
    slug: "notchly",
    name: "Notchly",
    tagline: "Turn your MacBook notch into a helpful hub for music, quick file drops, and widgets.",
    line: "Put music, files and your calendar in the notch",
    category: "macOS Utilities",
    platform: "macOS",
    priceUSD: 15,
    dodoProductId: "pdt_0Nc8R7mvSea8Krzqc0TW5",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0Nc8R7mvSea8Krzqc0TW5?quantity=1",
    icon: "laptop",
    heroBadge: "MacBook Essential",
    description: "Notchly turns the space around your MacBook notch into a hub for music, a quick file shelf, clipboard history, calendar, and status widgets. On Macs without a notch it runs as a floating bar at the top of the screen. Download Free for the essentials, or unlock Pro once for $15 with an offline license key.",
    problemStatement: "The MacBook notch sits on your screen taking up space without doing anything useful while your desktop stays cluttered with loose files and background windows.",
    solutionStatement: "Hover over or drag files into your notch to hold files, control music playback with live album art, and check battery, storage, and calendar at a glance.",
    keyFeatures: [
      "Free: 6 widgets (Clock, Battery, Storage, Shortcuts, Calendar, Uptime), up to 3 active slots",
      "Free: Music controls, Shelf (10 items), Clipboard (5 items), Bookmarks (5 items), full-screen capture, audio notes, and Zoom/Google Meet call controls",
      "Pro ($15 once): 12 extra widgets, up to 12 active slots, 60 clipboard items with OCR, 40 bookmarks, 100 shelf items",
      "Pro ($15 once): Coding agent monitor, Teleprompter, Sessions, Productivity, Screen recording, Camera, Region/Window capture, Browser controls, and HUD styles",
      "Runs on macOS 14 or later, Apple silicon and Intel, with floating bar fallback on Macs without a notch"
    ],
    techStack: "Native Swift & AppKit for macOS",
    downloadUrl: downloadUrlFor("notchly"),
    terminalCommand: curlCommandFor("notchly"),
    image: "/images/shots/notchly.webp",
    accessModel: "free-pro",
    requiresKey: true
  },
  tool("portpilot", "PortPilot", "macOS Utilities", 9.99, "pdt_0NtaFoAh2iOwljEebFUcv", "network"),
  {
    ...tool("devset", "Developer set", "Developer Tools", 14.99, "pdt_0Nv0varQnCYN2iaK3jDYU", "package"),
    includes: ["portpilot", "jsonlens", "textdiff", "timestamp", "hashcheck", "subnetmate"],
    image: undefined,
    accessModel: "paid-only",
    downloadUrl: "https://mac.everytools.top/devset#buy",
    terminalCommand: ""
  },
  tool("jsonlens", "JSONLens", "Developer Tools", 4.99, "pdt_0NtaFoFYUOplvjF3Y1hJj", "code"),
  tool("hashcheck", "HashCheck", "Developer Tools", 3.99, "pdt_0NtaFoJCLm0YAm4OEyFTv", "shield-check"),
  tool("timestamp", "Timestamp", "Developer Tools", 3.99, "pdt_0NtaFoN5O0tsTgchdPKH6", "clock"),
  tool("subnetmate", "SubnetMate", "Developer Tools", 6.99, "pdt_0NtaFoS3ZmrhFNoA1MdgP", "network"),
  tool("textdiff", "TextDiff", "Developer Tools", 5.99, "pdt_0NtaFoVv461O5vOisvg2b", "git-compare"),
  tool("datecalc", "DateCalc", "Calculators", 2.99, "pdt_0NtaFoa9zxoQAhfTlvYpY", "calendar"),
  tool("margincalc", "MarginCalc", "Calculators", 4.99, "pdt_0NtaFofHIkJEBA3xWOgbL", "percent"),
  tool("qrforge", "QRForge", "Media & Privacy", 4.99, "pdt_0NtaFokp1RcidSeF1ESit", "qr-code"),
  tool("images2pdf", "Images2PDF", "File & Documents", 4.99, "pdt_0NtaFotiXAsfmtxrcJolu", "file-text"),
  {
    // Replace the Dodo product with a real one before removing draft.
    ...tool("glowcue", "GlowCue", "macOS Utilities", 4.99, "unreleased", "lightbulb"),
    hostedCheckoutUrl: "",
    terminalCommand: "",
    downloadUrl: "",
    draft: true
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  const byDodoId = PRODUCTS.find(p => !p.draft && p.dodoProductId === slug);
  if (byDodoId) return byDodoId;
  const normalized = slug.toLowerCase().replace(/[^a-z0-9]/g, "");
  return PRODUCTS.find(p => p.slug.toLowerCase().replace(/[^a-z0-9]/g, "") === normalized);
}

/**
 * The app's product in Dodo. Dodo keeps test and live products apart, so in test mode the ids come from
 * DODO_TEST_PRODUCTS (made by scripts/dodo_test_products.mjs). A shop without that list cannot sell in
 * test mode, which also stops anyone from getting a real key with a test card. Server only.
 */
export function dodoIdFor(product: Product): string | undefined {
  if (product.draft) return undefined;
  if (process.env.DODO_PAYMENTS_ENVIRONMENT === "live_mode") return product.dodoProductId;
  try {
    return JSON.parse(process.env.DODO_TEST_PRODUCTS || "{}")[product.slug];
  } catch {
    return undefined;
  }
}

/** The app somebody paid for, judged only by the Dodo product ids in the payment itself. */
export function productInPayment(payment: { product_cart?: Array<{ product_id?: string }> | null }): Product | undefined {
  const ids = new Set((payment.product_cart ?? []).map((item) => item.product_id));
  return PRODUCTS.find((p) => ids.has(dodoIdFor(p)) && dodoIdFor(p));
}

/** Each app somebody bought with its key. A set stores one key on each line. */
export function keysOf(product: Product, stored: string): { app: Product; key: string }[] {
  const keys = stored.split("\n");
  return (product.includes ?? [product.slug]).flatMap((slug, i) => {
    const app = getProductBySlug(slug);
    return app && keys[i] ? [{ app, key: keys[i] }] : [];
  });
}

/** What the apps in a set cost one by one. */
export function priceApart(product: Product): number {
  return (product.includes ?? []).reduce((sum, slug) => sum + Math.round((getProductBySlug(slug)?.priceUSD ?? 0) * 100), 0) / 100;
}

/** Minimum OS label, including products without tool-copy (Notchly). */
export function osLabel(product: Product): string {
  if (product.copy?.os) return product.copy.os;
  if (product.slug === "notchly") return "macOS 14 or later, Apple silicon and Intel";
  return "macOS 13 or later, Apple silicon or Intel";
}

/** How somebody gets it, in a few words. */
export function tryLabel(product: Product): string {
  if (product.slug === "spaceex") return "free to scan, pro to clean";
  if (product.accessModel === "free-pro") return "free + pro";
  return "one-time purchase";
}

/** Display price for marketing UI (matches Dodo / checkout). */
export function formatUSD(priceUSD: number): string {
  return Number.isInteger(priceUSD) ? `$${priceUSD}` : `$${priceUSD.toFixed(2)}`;
}

export function priceLabelForSlug(slug: string): string {
  const p = getProductBySlug(slug);
  return p ? formatUSD(p.priceUSD) : "";
}

export function getCategories(): Array<Product["category"]> {
  return [
    "Developer Tools",
    "macOS Utilities",
    "Calculators",
    "Media & Privacy",
    "File & Documents"
  ];
}

export function getProductFaqs(product: Product): ProductFAQ[] {
  const { name, copy } = product;
  const price = formatUSD(product.priceUSD), set = product.includes;
  const faqs: ProductFAQ[] = [...(copy?.faqs ?? [])];
  if (product.draft) return [...faqs, {
    question: `When can I buy ${name}?`,
    answer: `${name} is coming soon. The planned price is ${price} once for Pro, with a free preview mode to test the lights around your notch or top line. Downloads and checkout are not open yet.`
  }];
  faqs.push({
    question: "Is it a subscription?",
    answer: `No. You pay ${price} once and keep ${set ? "all six apps, with their updates," : `${name}, with its updates,`} on every Mac you own. Dodo Payments handles the sale and adds tax where your country requires it.`
  });
  if (product.accessModel === "free-pro") {
    const freeSummary = copy?.freeSummary ?? "The core widgets, music controls, shelf, clipboard, bookmarks, and full-screen capture stay free forever.";
    const proSummary = copy?.proSummary ?? `One ${price} offline license key unlocks every Pro widget, higher caps, agent monitor, teleprompter, screen recording, and browser controls.`;
    faqs.push({
      question: "What is free and what needs Pro?",
      answer: `Free: ${freeSummary} Pro: ${proSummary}`
    });
  } else {
    faqs.push({
      question: "Is there a free trial?",
      answer: `No. ${name} is a one-time purchase with no trial or subscription. Check the Mac requirements on this page before buying; the installer also checks your Mac before installing. If it cannot run on your Mac or does not do what its page says, write to us within 7 days.`
    });
  }
  if (copy) {
    faqs.push(
      { question: "Which Macs does it run on?", answer: `${copy.os}.` },
      { question: "Does it send anything over the internet?", answer: `No. ${set ? "The apps do their work on your Mac and have" : `${name} does its work on your Mac and has`} no account and no tracking. Your key is checked on your Mac too.` }
    );
  }
  if (!NOTARISED) faqs.push(WARNING_FAQ);
  faqs.push(product.accessModel === "paid-only" ? PAID_ONLY_REFUND_FAQ : REFUND_FAQ);
  return faqs;
}

/** Set to true once the builds are signed with an Apple Developer ID and notarised. Removes the help about warnings. */
export const NOTARISED = false;

export const REFUND_FAQ: ProductFAQ = {
  question: "Can I get a refund?",
  answer: "Free + Pro apps let you try the free version first, so Pro upgrades are final unless your key does not arrive, you are charged twice, or the app does not do what its page says. One-time purchase apps without a free version carry a 7-day compatibility and defect guarantee."
};

export const PAID_ONLY_REFUND_FAQ: ProductFAQ = {
  question: "Can I get a refund?",
  answer: "One-time purchase apps do not include a free trial. If an app cannot run on your Mac or does not do what its page says, write to us within 7 days and we will put it right or refund it."
};

/** Said the same way everywhere, because it is the first thing a careful person asks. */
export const WARNING_FAQ: ProductFAQ = {
  question: "Why does macOS warn me if I download it in a browser?",
  answer: "Apple checks apps for makers who pay for its yearly program. We are not in it yet, so macOS cannot vouch for our apps and stops them when they come from a browser. The one-line install avoids this, and it compares the file with our published checksum before it installs anything. If you downloaded the file yourself, open System Settings, choose Privacy & Security, scroll down and click Open Anyway. You only do this once."
};
