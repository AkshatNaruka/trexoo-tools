import { curlCommandFor, downloadUrlFor } from "@/lib/downloads";

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  category: "Developer Tools" | "Calculators" | "Media & Privacy" | "File & Documents" | "macOS Utilities";
  platform: "macOS & iOS" | "macOS" | "iOS";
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
}



export const PRODUCTS: Product[] = [
  {
    slug: "notchly",
    name: "Notchly",
    tagline: "Turn your MacBook notch into a helpful hub for music, quick file drops, and widgets.",
    category: "macOS Utilities",
    platform: "macOS",
    priceUSD: 15,
    dodoProductId: "pdt_0Nc8R7mvSea8Krzqc0TW5",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0Nc8R7mvSea8Krzqc0TW5?quantity=1",
    icon: "laptop",
    heroBadge: "MacBook Essential",
    description: "Notchly transforms the empty black space around your MacBook screen notch into a quick drop zone for files, music controller, and battery status center. Runs natively with 0% idle CPU and zero telemetry.",
    problemStatement: "The MacBook notch sits on your screen taking up space without doing anything useful while your desktop stays cluttered with loose files and background windows.",
    solutionStatement: "Just hover over or drag files into your notch to quickly hold files, control music playback with album art, and check your device battery at a glance.",
    keyFeatures: [
      "Hover over your notch to open a sleek mini dashboard with zero lag",
      "Drag and drop shelf to easily hold files while multitasking across apps",
      "Quick music controls with live album art, track details, and playback buttons",
      "Battery health, time, and calendar peek right from your notch bezel",
      "Runs smoothly with zero battery drain on Apple Silicon (M1/M2/M3/M4)",
      "Includes in-app License tab for instant lifetime activation and offline updates"
    ],
    techStack: "Native Swift & AppKit for macOS",
    downloadUrl: downloadUrlFor("notchly"),
    terminalCommand: curlCommandFor("notchly"),
    image: "/images/tools/notchly.webp"
  },
  {
    slug: "portpilot",
    name: "PortPilot",
    tagline: "See and close stuck background apps and network ports right from your Mac menu bar.",
    category: "macOS Utilities",
    platform: "macOS",
    priceUSD: 9.99,
    dodoProductId: "pdt_0NtaFoAh2iOwljEebFUcv",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFoAh2iOwljEebFUcv?quantity=1",
    icon: "network",
    heroBadge: "Menu Bar Utility",
    description: "Never wonder why an app won't start or why port 3000 is blocked. PortPilot lives in your menu bar, shows running apps, and lets you close frozen servers in one click.",
    problemStatement: "Frozen background servers and node processes often lock network connections silently, throwing EADDRINUSE errors and forcing awkward terminal lsof/kill commands.",
    solutionStatement: "A clean menu bar icon that monitors active listening ports and lets you terminate any stuck background process with a single click.",
    keyFeatures: [
      "Real-time list of all active network listening connections and background processes",
      "One-click button to safely terminate stuck background development servers (3000, 8080, 5432...)",
      "Instant search and filter by process name, PID, or port number",
      "Always available in your macOS menu bar with instant sub-millisecond response",
      "Completely private and offline with zero background telemetry or battery drain",
      "Integrated in-app License tab for seamless lifetime key verification"
    ],
    techStack: "Native Swift & AppKit for macOS",
    downloadUrl: downloadUrlFor("portpilot"),
    terminalCommand: curlCommandFor("portpilot"),
    image: "/images/tools/portpilot.webp"
  },
  {
    slug: "spaceex",
    name: "SpaceEX",
    tagline: "See what takes up your Mac storage in 8 visual ways and safely delete useless files.",
    category: "macOS Utilities",
    platform: "macOS",
    priceUSD: 19,
    dodoProductId: "pdt_0NtaFo50zyGzOP3XTRr9T",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFo50zyGzOP3XTRr9T?quantity=1",
    icon: "hard-drive",
    heroBadge: "Native Swift Disk Manager",
    description: "SpaceEX is a native Swift macOS storage analyzer and Trash-first disk cleaner (~3 MB Universal binary, zero Node.js dependency). Explore folders with accurate APFS sizing, switch across 8 visualizers, sweep dev and AI caches, uninstall apps with hidden ~/Library leftovers, and remove SHA-256 duplicates.",
    problemStatement: "Reclaiming storage shouldn't be guesswork. Build targets, temporary npx binaries, AI model weights, and auto-updater staging silently consume tens of gigabytes, while typical cleaners delete files blindly without your review.",
    solutionStatement: "SpaceEX scans all useless caches and build targets, visualizes your storage in 8 ways, and gives you a transparent review queue asking to confirm before deleting anything.",
    keyFeatures: [
      "8 Visual Views: Sunburst radar, Folders, Bubbles, Mind Map, Age Map, Treemap, Top Sizes, and Live Recovery Gauge",
      "Deep Useless File Scanner: detects NPM/NPX binaries, Cargo targets, AI weights, Pip/UV caches, and updater staging",
      "Ask-Before-Delete Guarantee: review exact file paths, sizes, and regenerable notes before confirming cleanup",
      "Complete App Uninstaller: removes apps and sweeps hidden leftover ~/Library caches, preferences, and HTTPStorages",
      "Exact Duplicate Finder: SHA-256 byte-for-byte duplicate scanner for forgotten copies and downloads",
      "Live Storage Monitor: watch your disk space free up in real time with zero cloud telemetry",
      "Scan History & Diff: compare drive snapshots to catch silent gigabyte bloat early",
      "100% Private & Offline: runs entirely locally on your Mac with zero cloud servers and in-app License tab"
    ],
    techStack: "Native Swift & AppKit for macOS",
    downloadUrl: downloadUrlFor("spaceex"),
    terminalCommand: curlCommandFor("spaceex"),
    image: "/images/tools/spaceex.webp"
  },
  {
    slug: "jsonlens",
    name: "JSONLens",
    tagline: "Format, validate, and inspect JSON files locally on your Mac and iPhone.",
    category: "Developer Tools",
    platform: "macOS & iOS",
    priceUSD: 4.99,
    dodoProductId: "pdt_0NtaFoFYUOplvjF3Y1hJj",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFoFYUOplvjF3Y1hJj?quantity=1",
    icon: "code",
    heroBadge: "Private File Viewer",
    description: "A blistering-fast, private viewer and editor for JSON data. Clean up messy files with one click, spot formatting errors instantly, and explore large files without uploading them online.",
    problemStatement: "Pasting customer records, API tokens, or business documents into online web formatters risks leaking private credentials and data to third parties.",
    solutionStatement: "Everything is parsed and formatted directly in-memory on your device. Your data never touches the internet or third-party servers.",
    keyFeatures: [
      "One-click formatting with neat 2-space, 4-space, or compact minified views",
      "Instant error checker that highlights exact lines and columns with syntax issues",
      "Interactive tree view to collapse and expand large data sections with node counters",
      "Live search and filtering across keys and nested payload structures",
      "Quick statistics: key counts, character/byte size, and hierarchy depth",
      "Persistent session state saving your work automatically across relaunches",
      "100% offline with zero network connection needed and in-app License tab"
    ],
    techStack: "Native Swift & SwiftUI for macOS & iOS",
    downloadUrl: downloadUrlFor("jsonlens"),
    terminalCommand: curlCommandFor("jsonlens"),
    image: "/images/tools/jsonlens.webp"
  },
  {
    slug: "hashcheck",
    name: "HashCheck",
    tagline: "Verify downloaded files and check file integrity instantly with zero command line.",
    category: "Developer Tools",
    platform: "macOS & iOS",
    priceUSD: 3.99,
    dodoProductId: "pdt_0NtaFoJCLm0YAm4OEyFTv",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFoJCLm0YAm4OEyFTv?quantity=1",
    icon: "shield-check",
    heroBadge: "File Integrity",
    description: "Easily verify whether downloaded files, disk images, and software installers are genuine and uncorrupted. Drag any file in to compare checksums with a clear green match badge.",
    problemStatement: "Checking file checksums in the terminal is awkward, slow for large multi-gigabyte downloads, and easy to misread by hand.",
    solutionStatement: "Just drag and drop your file or paste a hash. HashCheck streams large files in 64KB chunks to hash multi-GB files without memory bloat and displays instant match badges.",
    keyFeatures: [
      "Streaming 64KB chunked file hashing for multi-gigabyte disk images (.dmg, .iso, .pkg) with zero RAM bloat",
      "Simultaneous calculation of SHA-256, SHA-512, SHA-384, and MD5 checksums",
      "Automatic comparison: shows a bright green checkmark when checksums match and red on mismatch",
      "Super fast hardware acceleration powered by Apple CryptoKit",
      "One-click copy for any calculated hash string and input persistence across relaunches",
      "Runs 100% offline on your device with complete privacy and in-app License tab"
    ],
    techStack: "Native Swift & CryptoKit for macOS & iOS",
    downloadUrl: downloadUrlFor("hashcheck"),
    terminalCommand: curlCommandFor("hashcheck"),
    image: "/images/tools/hashcheck.webp"
  },
  {
    slug: "timestamp",
    name: "Timestamp",
    tagline: "Convert timestamps, dates, and time zones instantly on your Mac and iPhone.",
    category: "Developer Tools",
    platform: "macOS & iOS",
    priceUSD: 3.99,
    dodoProductId: "pdt_0NtaFoN5O0tsTgchdPKH6",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFoN5O0tsTgchdPKH6?quantity=1",
    icon: "clock",
    heroBadge: "Time & Date Utility",
    description: "Easily turn Unix timestamps into human-readable dates and local times. Works both ways, with a live ticking clock, reverse converter, and one-click copy.",
    problemStatement: "Deciphering timestamps like '1725624120' in database exports or logs usually means searching web converters multiple times a day.",
    solutionStatement: "A clean, private converter that instantly translates any date or timestamp into your local timezone, UTC, and relative intervals with bidirectional parsing.",
    keyFeatures: [
      "Bidirectional conversion: converts Unix epochs to dates and reverse-parses ISO 8601 strings back to epoch",
      "Automatically detects seconds, milliseconds, and microseconds with invalid-epoch warning badges",
      "Shows your local timezone, UTC, and standardized dates side-by-side",
      "Friendly relative intervals (e.g., 'Just now', '12 minutes ago', 'in 3 days')",
      "Live ticking current timestamp with one-tap copy and input persistence across restarts",
      "100% private and offline on your device with in-app License tab"
    ],
    techStack: "Native Swift & SwiftUI for macOS & iOS",
    downloadUrl: downloadUrlFor("timestamp"),
    terminalCommand: curlCommandFor("timestamp"),
    image: "/images/tools/timestamp.webp"
  },
  {
    slug: "subnetmate",
    name: "SubnetMate",
    tagline: "Network IP and subnet calculator for easy IP address and range planning.",
    category: "Developer Tools",
    platform: "macOS & iOS",
    priceUSD: 6.99,
    dodoProductId: "pdt_0NtaFoS3ZmrhFNoA1MdgP",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFoS3ZmrhFNoA1MdgP?quantity=1",
    icon: "network",
    heroBadge: "Network Planner",
    description: "Plan network ranges without the mental math. See usable IP ranges, broadcast addresses, subnet masks, and binary bit layouts instantly with a clean visual slider.",
    problemStatement: "Calculating network ranges, broadcast addresses, and usable host limits in your head or on cluttered websites is slow and error-prone.",
    solutionStatement: "Move the prefix slider or type any IP address to instantly see host counts, network boundaries, binary bit breakdowns, and mask details with recents history.",
    keyFeatures: [
      "Instant calculations for any IPv4 network prefix (/0 to /32) with visual slider",
      "Visual binary bit breakdown of both IP address and Subnet Mask octets",
      "Saved recents history list in UserDefaults for 1-click recall of past subnets",
      "Clearly displays first usable IP, last usable IP, broadcast address, and wildcard mask",
      "Shows total and usable device counts with automatic RFC1918 private network detection (Class A/B/C/Loopback)",
      "Clean, modern interface with input persistence and in-app License tab"
    ],
    techStack: "Native Swift & SwiftUI for macOS & iOS",
    downloadUrl: downloadUrlFor("subnetmate"),
    terminalCommand: curlCommandFor("subnetmate"),
    image: "/images/tools/subnetmate.webp"
  },
  {
    slug: "textdiff",
    name: "TextDiff",
    tagline: "Compare two texts or files side-by-side to highlight differences instantly.",
    category: "Developer Tools",
    platform: "macOS & iOS",
    priceUSD: 5.99,
    dodoProductId: "pdt_0NtaFoVv461O5vOisvg2b",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFoVv461O5vOisvg2b?quantity=1",
    icon: "git-compare",
    heroBadge: "Text Comparison",
    description: "Find differences between two text documents, code files, or contracts in seconds. Highlights additions, deletions, and percentage similarity with total privacy.",
    problemStatement: "Uploading private contracts, code, or sensitive client notes to online diff checkers risks exposing your confidential information to third-party servers.",
    solutionStatement: "Compare files right on your Mac with zero internet needed. Native Myers diffing highlights additions and deletions with an instant similarity percentage.",
    keyFeatures: [
      "Side-by-side and unified views with clear green addition and red deletion line highlighting",
      "Native Myers diffing algorithm for optimal longest common subsequence edit scripts",
      "Instant similarity percentage score and exact line modification statistics",
      "Direct editing mode so you can tweak, merge, and adjust text on the fly",
      "Automatic input persistence across sessions so you never lose comparison drafts",
      "100% private and offline on your computer with in-app License tab"
    ],
    techStack: "Native Swift & SwiftUI for macOS & iOS",
    downloadUrl: downloadUrlFor("textdiff"),
    terminalCommand: curlCommandFor("textdiff"),
    image: "/images/tools/textdiff.webp"
  },
  {
    slug: "datecalc",
    name: "DateCalc",
    tagline: "Calculate business days, countdowns, and project deadlines with zero ads.",
    category: "Calculators",
    platform: "macOS & iOS",
    priceUSD: 2.99,
    dodoProductId: "pdt_0NtaFoa9zxoQAhfTlvYpY",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFoa9zxoQAhfTlvYpY?quantity=1",
    icon: "calendar",
    heroBadge: "Date Calculator",
    description: "Find the exact working days (excluding weekends) or calendar days between any two dates. Plan project deadlines with quick presets and zero clutter.",
    problemStatement: "Calculating working days between dates means manually counting on a calendar or using ad-heavy, tracking-laden calculator websites.",
    solutionStatement: "Pick your start and end dates or use quick presets to get working day totals, calendar duration, and week breakdowns instantly with bi-directional offsets.",
    keyFeatures: [
      "Accurate business days calculation that automatically excludes weekends (Saturdays & Sundays)",
      "Full duration breakdown into exact years, months, weeks, and total calendar days",
      "Quick milestone presets: +5, +10, +20, +60 business days and +7, +30, +60, +90 calendar days, +1 year",
      "Add or subtract days easily to calculate future or past milestone dates",
      "One-click summary copy ready to paste into emails, invoices, or project plans",
      "Input persistence across relaunches and in-app License tab"
    ],
    techStack: "Native Swift & SwiftUI for macOS & iOS",
    downloadUrl: downloadUrlFor("datecalc"),
    terminalCommand: curlCommandFor("datecalc"),
    image: "/images/tools/datecalc.webp"
  },
  {
    slug: "margincalc",
    name: "MarginCalc",
    tagline: "Calculate profit margins, markup, and break-even sales for your business.",
    category: "Calculators",
    platform: "macOS & iOS",
    priceUSD: 4.99,
    dodoProductId: "pdt_0NtaFofHIkJEBA3xWOgbL",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFofHIkJEBA3xWOgbL?quantity=1",
    icon: "percent",
    heroBadge: "Business Calculator",
    description: "Price your products with complete confidence. Easily calculate profit margins, markup percentages, and break-even sales volume without spreadsheet confusion.",
    problemStatement: "Confusing markup with profit margin causes business owners and sellers to misprice items and accidentally sell at a loss.",
    solutionStatement: "Enter your product cost and target price to see real-time profit margin, markup percentage, net profit, and break-even units with 3 specialized solvers.",
    keyFeatures: [
      "3 Mathematical Solvers: 1) Solve Margin & Markup from Cost & Price, 2) Solve Selling Price from Cost & Target Margin, 3) Solve Max Cost from Price & Target Margin",
      "Break-even analysis: computes break-even sales volume (units) and break-even revenue given fixed operating costs",
      "Clear visual comparison showing the difference between Profit Margin % and Markup %",
      "Input persistence and non-numeric validation hints to prevent formula calculation errors",
      "Instant copyable summary for client quotes, wholesale pricing, and pitch sheets",
      "100% offline financial accuracy with in-app License tab"
    ],
    techStack: "Native Swift & SwiftUI for macOS & iOS",
    downloadUrl: downloadUrlFor("margincalc"),
    terminalCommand: curlCommandFor("margincalc"),
    image: "/images/tools/margincalc.webp"
  },
  {
    slug: "qrforge",
    name: "QRForge",
    tagline: "Create custom QR codes for websites, Wi-Fi networks, and contact cards.",
    category: "Media & Privacy",
    platform: "macOS & iOS",
    priceUSD: 4.99,
    dodoProductId: "pdt_0NtaFokp1RcidSeF1ESit",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFokp1RcidSeF1ESit?quantity=1",
    icon: "qr-code",
    heroBadge: "Private QR Generator",
    description: "Make clean, high-resolution QR codes that never expire and never track your visitors. Generate QR codes for website links, instant Wi-Fi login, and vCard contact cards.",
    problemStatement: "Most free online QR generators route scans through third-party tracking links and eventually deactivate your codes unless you pay monthly.",
    solutionStatement: "QRForge generates direct, permanent QR codes offline on your device with zero tracking links, direct NSSavePanel PNG file export, and full vCard/Wi-Fi presets.",
    keyFeatures: [
      "Permanent direct QR codes that never expire and cannot be redirected or tracked",
      "Wi-Fi network preset: guests scan to join your Wi-Fi (WPA2/WPA3/WEP/Open) with hidden SSID and password escaping",
      "vCard contact card preset: scans directly save Name, Phone, Email, Company, Title, and URL into address books",
      "Direct disk file export: saves crisp high-resolution PNG images directly to your Mac via native save panel",
      "One-click copy directly to your clipboard as high-res image and persistent input fields",
      "Zero network requests, runs 100% locally with in-app License tab"
    ],
    techStack: "Native Swift & CoreImage for macOS & iOS",
    downloadUrl: downloadUrlFor("qrforge"),
    terminalCommand: curlCommandFor("qrforge"),
    image: "/images/tools/qrforge.webp"
  },
  {
    slug: "imageshrink",
    name: "ImageShrink",
    tagline: "Shrink image file sizes and remove private location data from photos.",
    category: "Media & Privacy",
    platform: "macOS & iOS",
    priceUSD: 6.99,
    dodoProductId: "pdt_0NtaFopNYIV1pLDEKKrZK",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFopNYIV1pLDEKKrZK?quantity=1",
    icon: "file-image",
    heroBadge: "Photo Optimizer",
    description: "Reduce photo file sizes by up to 80% without noticeable quality loss. Automatically strips sensitive GPS locations and camera details before sharing.",
    problemStatement: "Uploading heavy photos with embedded home GPS coordinates wastes storage, slows email sends, and compromises your personal privacy.",
    solutionStatement: "ImageShrink compresses JPEG, PNG, and HEIC photos locally on your Mac and removes private location tags in one quick step.",
    keyFeatures: [
      "Compress JPEG, PNG, and HEIC photos with instant before/after size savings calculation",
      "Automatic privacy cleaner: removes hidden GPS location coordinates, camera lens tags, and timestamps",
      "Resize image dimensions while preserving perfect aspect ratios",
      "Adjustable quality slider so you stay in total control of visual fidelity and file size",
      "Compression failure recovery and input persistence across app sessions",
      "100% private: all compression happens offline directly in Apple CoreGraphics and ImageIO"
    ],
    techStack: "Native Swift & CoreGraphics for macOS & iOS",
    downloadUrl: downloadUrlFor("imageshrink"),
    terminalCommand: curlCommandFor("imageshrink"),
    image: "/images/tools/imageshrink.webp"
  },
  {
    slug: "images2pdf",
    name: "Images2PDF",
    tagline: "Convert photos, receipts, and scans into a clean multi-page PDF.",
    category: "File & Documents",
    platform: "macOS & iOS",
    priceUSD: 4.99,
    dodoProductId: "pdt_0NtaFotiXAsfmtxrcJolu",
    hostedCheckoutUrl: "https://checkout.dodopayments.com/buy/pdt_0NtaFotiXAsfmtxrcJolu?quantity=1",
    icon: "file-text",
    heroBadge: "PDF Converter",
    description: "Turn photos of receipts, tax documents, sketches, and notes into a neat, standardized PDF document ready to email or store.",
    problemStatement: "Sending loose image files for receipts and forms looks unprofessional, while online PDF tools upload your private papers to third-party cloud servers.",
    solutionStatement: "Images2PDF combines your pictures into a standardized A4 or Letter PDF document locally with margin controls and zero cloud upload.",
    keyFeatures: [
      "Combine unlimited photos into a single multi-page PDF document in Apple PDFKit",
      "Standard A4 and US Letter page sizes with adjustable document margins (None 0pt, Small 20pt, Normal 40pt)",
      "Maintains original photo clarity with automatic center fitting and aspect ratio preservation",
      "Easy drag-and-drop to reorder pages before saving with empty-list safety checks",
      "Direct save to your Mac folders or iPhone Files app with input persistence",
      "100% offline, zero network access required, with in-app License tab"
    ],
    techStack: "Native Swift & PDFKit for macOS & iOS",
    downloadUrl: downloadUrlFor("images2pdf"),
    terminalCommand: curlCommandFor("images2pdf"),
    image: "/images/tools/images2pdf.webp"
  }
];

export function getProductBySlug(slug: string): Product | undefined {
  const byDodoId = PRODUCTS.find(p => p.dodoProductId === slug);
  if (byDodoId) return byDodoId;
  const normalized = slug.toLowerCase().replace(/[^a-z0-9]/g, "");
  return PRODUCTS.find(p => p.slug.toLowerCase().replace(/[^a-z0-9]/g, "") === normalized);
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

export interface ProductFAQ {
  question: string;
  answer: string;
}

export function getProductFaqs(product: Product): ProductFAQ[] {
  return [
    {
      question: `How does ${product.name} protect my data compared to free online tools?`,
      answer: `${product.name} is built from the ground up as a 100% offline native application for macOS and iOS. Unlike cloud-based alternatives and online converters that upload your data, private files, or source code to remote third-party servers, ${product.name} performs all operations directly in memory on your Mac using native Apple frameworks. It requires zero network access, emits zero background telemetry, and keeps your proprietary information completely private. Your data never leaves your device.`
    },
    {
      question: `Is ${product.name} really a one-time purchase with zero recurring subscriptions?`,
      answer: `Yes. Trexoo strictly enforces a transparent anti-subscription policy: buy once, own forever. For a single one-time payment of $${product.priceUSD.toFixed(2)}, you receive a permanent lifetime license with zero monthly or annual recurring fees. Your license includes free future bug fixes, performance improvements, and ongoing macOS updates across all your personal Mac computers.`
    },
    {
      question: `What macOS versions and hardware architectures are supported?`,
      answer: `${product.name} is compiled natively as a universal binary for Apple Silicon (M1, M2, M3, M4) and Intel x86_64 processors. It supports macOS 12.0 Monterey, macOS 13 Ventura, macOS 14 Sonoma, and macOS 15 Sequoia+. Built using pure Swift, SwiftUI, and AppKit with zero Electron or webview bloat, ${product.name} launches in under 0.1 seconds and consumes negligible CPU and RAM.`
    },
    {
      question: `How do I install and activate ${product.name} on my Mac?`,
      answer: `Installation is instant. You can download the signed universal macOS .zip archive directly from Trexoo.ai and double-click to run, or install via terminal using: \`${product.terminalCommand}\`. Every download is pre-sanitized for macOS Gatekeeper. Once opened, the app is fully functional out-of-the-box, with an optional in-app License tab to activate your lifetime key.`
    }
  ];
}
