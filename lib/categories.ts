export interface CategoryMeta {
  slug: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  editorialGuide: string;
  productSlugs: string[];
  keywords: string[];
  faqs: { question: string; answer: string }[];
}

export const CATEGORIES: CategoryMeta[] = [
  {
    slug: "macos-utilities",
    name: "macOS Utilities",
    badge: "Core OS Enhancements",
    tagline: "High-performance native utilities engineered for macOS power users.",
    description: "Reclaim control of your Mac. From dynamic notch HUDs to open port inspection and 8-way APFS disk visualization, these utilities run with 0% idle CPU and zero telemetry.",
    editorialGuide: "Standard macOS utilities often come bundled with invasive background daemons, heavy electron runtimes, or recurring subscriptions. Trexoo macOS Utilities are engineered in native Swift and AppKit to interact directly with Quartz, Network.framework, and APFS blocks. They consume less than 15MB of RAM, require zero internet access, and run completely offline on Apple Silicon and Intel Macs.",
    productSlugs: ["notchly", "portpilot", "spaceex"],
    keywords: [
      "macOS utilities",
      "native Mac apps",
      "best Mac utility apps",
      "Mac disk cleaner offline",
      "Mac menu bar port monitor",
      "MacBook notch productivity"
    ],
    faqs: [
      {
        question: "Do these macOS utilities require internet connectivity?",
        answer: "No. All Trexoo macOS utilities run 100% locally on your machine. There is zero telemetry, no cloud sync, and not a single byte of your data or file listing leaves your Mac."
      },
      {
        question: "Are these tools compatible with macOS Sequoia and Apple Silicon?",
        answer: "Yes. All apps are compiled natively for ARM64 (M1/M2/M3/M4) as well as x86_64 Intel Macs running macOS 12.0 or later."
      },
      {
        question: "How does licensing work?",
        answer: "Every utility is sold as a one-time purchase with a lifetime license. You pay once and own it forever with free updates across all 1.x releases."
      }
    ]
  },
  {
    slug: "developer-tools",
    name: "Developer Tools",
    badge: "Sub-Millisecond Engineering",
    tagline: "Zero-latency developer tools that run locally without leaking tokens or private data.",
    description: "Format confidential JSON payloads, compute Apple CryptoKit hashes, convert epoch timestamps, calculate IPv4 subnets, and visual-diff code without sending secrets to third-party web servers.",
    editorialGuide: "Every time a software engineer pastes an API payload, JWT token, or database record into an online web formatter, confidential customer data and credentials are sent to unknown cloud servers. Trexoo Developer Tools eliminate this security risk by executing all JSON serialization, Myers diffing, chunked 64KB streaming file hashing, and network subnet bit math locally on your Apple Silicon chip with sub-millisecond execution speeds and full input persistence.",
    productSlugs: ["jsonlens", "hashcheck", "timestamp", "subnetmate", "textdiff"],
    keywords: [
      "developer tools mac",
      "offline JSON formatter",
      "native hash generator mac",
      "streaming file hash mac",
      "Unix timestamp converter offline",
      "CIDR subnet calculator mac",
      "code diff tool mac"
    ],
    faqs: [
      {
        question: "Why not just use free web formatters and hash generators?",
        answer: "Web formatters frequently log payloads, cache requests, and expose your API keys or database tokens to third parties. Trexoo Developer Tools operate entirely in-memory on your device with 0 network calls."
      },
      {
        question: "Can HashCheck handle large files and disk images?",
        answer: "Yes. HashCheck uses a 64KB chunked streaming engine powered by Apple CryptoKit, allowing you to hash multi-gigabyte .dmg and .iso files without memory spikes or app freezes."
      },
      {
        question: "Do these developer tools run on macOS?",
        answer: "Yes. All 13 Trexoo developer tools are native macOS applications. They are not iOS or iPadOS apps, so they run on Apple Silicon and Intel Macs running macOS 13 or newer."
      },
      {
        question: "What diffing algorithm is used in TextDiff?",
        answer: "TextDiff uses the standard Myers diff algorithm implemented natively in Swift to produce optimal longest common subsequence (LCS) edit scripts with zero external dependencies."
      }
    ]
  },
  {
    slug: "calculators",
    name: "Calculators",
    badge: "Financial & Chronological Precision",
    tagline: "Ultra-fast specialized calculators for business margins and calendar schedules.",
    description: "Calculate gross profit margins, markup percentages, and break-even unit volumes, or compute exact working days between dates excluding bank holidays.",
    editorialGuide: "Spreadsheet formulas are error-prone and slow when making quick business pricing decisions or planning engineering sprints. Trexoo Calculators provide instant, bi-directional mathematical models for gross margin, markup, target profit pricing, break-even unit volumes, and working business days with instant keyboard shortcuts.",
    productSlugs: ["datecalc", "margincalc"],
    keywords: [
      "business margin calculator mac",
      "working days calculator offline",
      "gross margin markup calculator",
      "break-even sales calculator",
      "date difference calculator mac"
    ],
    faqs: [
      {
        question: "Does DateCalc account for weekends?",
        answer: "Yes. DateCalc provides separate calculations to compute total elapsed days as well as working business days excluding Saturdays and Sundays, with quick +5, +10, +20, and +60 business day presets."
      },
      {
        question: "What calculations does MarginCalc perform?",
        answer: "MarginCalc provides 3 bi-directional mathematical solvers: 1) Solve Margin & Markup from Cost & Price, 2) Solve Target Selling Price from Cost & Target Margin, and 3) Solve Maximum Cost from Selling Price & Target Margin, along with break-even sales unit and revenue analysis."
      }
    ]
  },
  {
    slug: "media-privacy",
    name: "Media & Privacy",
    badge: "Local Media Compilers",
    tagline: "Compress images, scrub EXIF GPS metadata, compile PDFs, and generate vector QR codes offline.",
    description: "Protect your personal privacy. Strip GPS coordinates from camera photos before sharing, compress images without quality loss, and compile multi-page PDFs locally.",
    editorialGuide: "Online PDF compilers and image compressors upload your sensitive tax forms, IDs, and personal photos to remote cloud servers for processing. Trexoo Media & Privacy tools leverage Apple's native CoreGraphics, ImageIO, and PDFKit frameworks to process media directly on your Mac, ensuring complete confidentiality.",
    productSlugs: ["qrforge", "imageshrink", "images2pdf"],
    keywords: [
      "offline QR code generator mac",
      "image compression EXIF stripper",
      "photo to PDF converter offline",
      "macOS privacy tools"
    ],
    faqs: [
      {
        question: "Does ImageShrink strip GPS location from photos?",
        answer: "Yes. ImageShrink includes a 1-click EXIF scrubber that strips GPS latitude/longitude, camera model, and timestamp metadata before exporting."
      },
      {
        question: "Can QRForge generate Wi-Fi connection QR codes?",
        answer: "Yes. QRForge generates vector QR codes for URLs, Wi-Fi networks (WPA2/WPA3), contact vCards, and plain text with custom error correction levels."
      }
    ]
  },
  {
    slug: "file-documents",
    name: "File & Documents",
    badge: "Local Document Workflows",
    tagline: "Compile photos into standardized PDFs without uploading your documents anywhere.",
    description: "Turn receipts, scans, and photo batches into clean multi-page A4 or US Letter PDFs. Everything happens in Apple PDFKit on your Mac.",
    editorialGuide: "Online PDF compilers upload sensitive tax forms, IDs, and personal photos to remote servers. Trexoo document tools compile locally with PDFKit: pick images, set page size and margins, export — nothing leaves the machine.",
    productSlugs: ["images2pdf"],
    keywords: [
      "images to pdf mac offline",
      "photo to pdf converter mac",
      "receipt scanner pdf mac"
    ],
    faqs: [
      {
        question: "Which page sizes does Images2PDF support?",
        answer: "A4 and US Letter, with an adjustable margin slider. Pages regenerate live as you change settings."
      },
      {
        question: "Do my images leave my Mac?",
        answer: "No. Compilation runs entirely in Apple PDFKit on-device. No account, no upload, no telemetry."
      }
    ]
  }
];

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return CATEGORIES.find(c => c.slug === slug);
}

