export interface CategoryMeta {
  slug: string;
  name: string;
  /** Page heading. */
  tagline: string;
  description: string;
  productSlugs: string[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "macos-utilities",
    name: "Mac utilities",
    tagline: "Mac utilities you buy once",
    description: "See which program is using a port, find out what fills your disk, and put the notch to use.",
    productSlugs: ["spaceex", "notchly", "portpilot", "glowcue"]
  },
  {
    slug: "developer-tools",
    name: "Developer tools",
    tagline: "Developer tools that keep your data on your Mac",
    description: "Read JSON, check downloads, convert timestamps, plan networks and compare texts, without pasting private data into a website.",
    productSlugs: ["devset", "portpilot", "jsonlens", "hashcheck", "timestamp", "subnetmate", "textdiff"]
  },
  {
    slug: "calculators",
    name: "Calculators",
    tagline: "Calculators for work days and prices",
    description: "Count working days between two dates, or see what you keep from every sale after fees and discounts.",
    productSlugs: ["datecalc", "margincalc"]
  },
  {
    slug: "media-privacy",
    name: "Photos, video and QR codes",
    tagline: "Tools for photos, video and QR codes",
    description: "Put Hinglish captions on videos, make photos smaller, remove the location hidden inside them, and create QR codes that never expire.",
    productSlugs: ["captionwala", "imageshrink", "qrforge", "images2pdf"]
  },
  {
    slug: "file-documents",
    name: "Documents",
    tagline: "Make PDFs from photos and scans",
    description: "Put receipts, scans and photos into one PDF without uploading them.",
    productSlugs: ["images2pdf"]
  }
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
