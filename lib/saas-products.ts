export interface SaasProduct {
  slug: string;
  name: string;
  tagline: string;
  category:
    | "Startup & Discovery"
    | "Career & AI"
    | "Viral & Marketing"
    | "Market Intelligence"
    | "AI & Writing"
    | "Finance & Documents"
    | "Productivity & Time"
    | "Developer Tools"
    | "Health & Lifestyle"
    | "Real Estate Tech"
    | "Interactive & Arcade";
  url: string;
  badge?: string;
  featured?: boolean;
  description: string;
  keyFeatures: string[];
  tags: string[];
  pricing: string;
  image?: string;
  accentColor?: string;
}

export const SAAS_CATEGORIES = [
  "All Products",
  "Startup & Discovery",
  "Career & AI",
  "Viral & Marketing",
  "Productivity & Time",
  "Developer Tools",
  "Health & Lifestyle",
  "Real Estate Tech",
  "Interactive & Arcade",
] as const;

export const SAAS_PRODUCTS: SaasProduct[] = [
  {
    slug: "saasuji",
    name: "SaasUji",
    tagline: "Honest startup discovery and community launchpad",
    category: "Startup & Discovery",
    url: "https://saasuji.com",
    badge: "Featured Platform",
    featured: true,
    accentColor: "#f59e0b",
    description:
      "A transparent startup discovery platform where indie makers launch new products, gain authentic customer traction, and discover high-utility software without paywalls or algorithmic bias.",
    keyFeatures: [
      "Transparent upvoting and honest product leaderboards",
      "Verified founder profiles and maker showcases",
      "Daily product launches with direct audience discovery",
      "Curated toolkits, boilerplates, and founder resources",
    ],
    tags: ["Next.js", "Directory", "Startup Discovery", "Indie Hackers"],
    pricing: "Free Discovery • Pro Launches",
  },
  {
    slug: "skilluply",
    name: "SkillUply",
    tagline: "Career intelligence platform for modern tech professionals",
    category: "Career & AI",
    url: "https://skilluply.life",
    badge: "Trending",
    featured: true,
    accentColor: "#3b82f6",
    image: "/images/saas/skilluply-preview.png",
    description:
      "An intelligent career acceleration and learning platform designed to help software engineers map skills, evaluate technical gaps, and navigate career growth with targeted learning paths.",
    keyFeatures: [
      "Dynamic software engineering career roadmaps",
      "Automated skill gap identification and assessments",
      "High-signal curated learning resources and exercises",
      "Targeted interview preparation and hiring insights",
    ],
    tags: ["Next.js", "PostgreSQL", "Career Intelligence", "AI Pathways"],
    pricing: "Free Access • Pro Acceleration",
  },
  {
    slug: "stealthespot",
    name: "StealTheSpot",
    tagline: "Pay-to-rank leaderboard & interactive 3D Spot City",
    category: "Viral & Marketing",
    url: "https://stealthespot.lol",
    badge: "Viral Hit",
    featured: true,
    accentColor: "#10b981",
    description:
      "A competitive, viral marketing game and pay-to-rank leaderboard featuring an interactive isometric 3D city where indie products, apps, and creators battle to claim the #1 spotlight.",
    keyFeatures: [
      "Live 3D isometric Spot City showing real products",
      "Dynamic spot takeover mechanics with instant rank climbing",
      "High-impact viral visibility and traffic for indie makers",
      "Real-time countdowns and competitive brand positioning",
    ],
    tags: ["Next.js", "Isometric 3D", "Gamified SaaS", "Viral Growth"],
    pricing: "Pay-Per-Spot Leaderboard",
  },
  {
    slug: "timertia",
    name: "Timertia",
    tagline: "Distraction-free time tracking and deep flow companion",
    category: "Productivity & Time",
    url: "https://timertia.vercel.app/",
    badge: "Indie Favorite",
    accentColor: "#6366f1",
    image: "/images/saas/timertia-preview.png",
    description:
      "A minimalist, aesthetic time tracking dashboard built for remote creators, freelancers, and developers to eliminate context switching and protect deep work.",
    keyFeatures: [
      "1-click lightweight timer with customizable focus intervals",
      "Visual productivity stats, charts, and consistency streaks",
      "Clean tag organization for client and personal projects",
      "Local-first storage ensuring your work stays completely private",
    ],
    tags: ["Next.js", "React", "Time Tracking", "Deep Work"],
    pricing: "100% Free & Open",
  },
  {
    slug: "job2remote",
    name: "Job2Remote",
    tagline: "Real-time remote job board curated for global tech talent",
    category: "Career & AI",
    url: "https://job2remote.vercel.app/",
    badge: "Live Listings",
    accentColor: "#ec4899",
    description:
      "Aggregates verified worldwide remote engineering, design, and product management jobs updated daily with direct company application links.",
    keyFeatures: [
      "100% remote-first listings with verified hiring companies",
      "Direct apply links straight to company application portals",
      "Transparent salary ranges and timezone flexibility filters",
      "Instant search by tech stack, level, and location freedom",
    ],
    tags: ["Job Board", "Next.js", "Remote Work", "Tech Careers"],
    pricing: "Free for Job Seekers",
  },
  {
    slug: "resterx",
    name: "RESTerX",
    tagline: "High-speed API testing dashboard & lightweight request runner",
    category: "Developer Tools",
    url: "https://resterx.vercel.app/",
    badge: "Dev Essential",
    accentColor: "#f97316",
    image: "/images/saas/resterx-preview.png",
    description:
      "Test REST endpoints, inspect response headers, and benchmark server latency with zero startup lag and none of the heavy memory footprint of legacy tools.",
    keyFeatures: [
      "Sub-millisecond endpoint latency measurement",
      "One-click curl command generator and syntax highlighter",
      "Environment variables and auth token management",
      "Clean visual JSON response tree with search and formatting",
    ],
    tags: ["Developer Tool", "Next.js", "API Client", "HTTP Debugger"],
    pricing: "100% Free Web Utility",
  },
  {
    slug: "calorizz",
    name: "Calorizz",
    tagline: "Smart nutrition tracker and personalized dietary calculator",
    category: "Health & Lifestyle",
    url: "https://calorizz.vercel.app/",
    badge: "PWA Ready",
    accentColor: "#84cc16",
    image: "/images/saas/calorizz-preview.png",
    description:
      "A fast Progressive Web App designed to help fitness enthusiasts and mindful eaters log meals, calculate macros, and maintain nutrition goals effortlessly.",
    keyFeatures: [
      "Clean macro and calorie target progress rings",
      "Speedy food search catalog with portion sizing",
      "Daily trend tracking and historical milestone charts",
      "Offline-ready Progressive Web App for home screen install",
    ],
    tags: ["React", "Firebase", "PWA", "Health & Wellness"],
    pricing: "Free Web App",
  },
  {
    slug: "swipehomes",
    name: "SwipeHomes",
    tagline: "Intuitive real estate discovery powered by fluid swiping",
    category: "Real Estate Tech",
    url: "https://swipehomes.vercel.app/",
    badge: "Interactive UI",
    accentColor: "#0ea5e9",
    image: "/images/saas/swipehomes-preview.png",
    description:
      "Finding a dream home made as simple as swiping. Browse listings with fluid gesture cards, interactive neighborhood maps, and price comparisons.",
    keyFeatures: [
      "Gesture-driven card swiping for fast property discovery",
      "Interactive map view with neighborhood amenities",
      "High-resolution image galleries and virtual walkthroughs",
      "One-tap bookmarking to compare favorite properties",
    ],
    tags: ["Next.js", "Maps API", "Interactive Cards", "Real Estate"],
    pricing: "Free Discovery",
  },
  {
    slug: "barkcli",
    name: "barkcli",
    tagline: "Git-native project management with autonomous AI agents",
    category: "Developer Tools",
    url: "https://barkcli.vercel.app/",
    badge: "AI Integrated",
    accentColor: "#a855f7",
    description:
      "Bridge the gap between your codebase and your issue tracker. Manage roadmaps directly through your git workflow backed by autonomous AI agents.",
    keyFeatures: [
      "Branch-coupled and commit-linked task management",
      "Synchronized terminal CLI and cloud web dashboard",
      "Autonomous agent task execution and pull request updates",
      "Markdown-first issues stored alongside code repositories",
    ],
    tags: ["Rust", "Go", "Git-Native", "AI Agents"],
    pricing: "Free Open Beta",
  },
  {
    slug: "minigamesdeck",
    name: "MiniGamesDeck",
    tagline: "Playful browser mini-games collection built for instant fun",
    category: "Interactive & Arcade",
    url: "https://minigamesdeck.vercel.app/",
    badge: "Instant Play",
    accentColor: "#eab308",
    image: "/images/saas/minigamesdeck-preview.png",
    description:
      "A lightweight web arcade of retro and modern mini-games built with HTML5 canvas, delivering instant gameplay with zero download time or signups.",
    keyFeatures: [
      "Smooth 60fps HTML5 canvas rendering engine",
      "Responsive touch controls for phone, tablet, and desktop",
      "Local high score recording and replayability",
      "Zero intrusive popups, banners, or paywalls",
    ],
    tags: ["JavaScript", "HTML5 Canvas", "Web Games", "Arcade"],
    pricing: "100% Free to Play",
  },
  {
    slug: "codeascii",
    name: "CodeASCII",
    tagline: "Aesthetic ASCII art banner generator for VS Code",
    category: "Developer Tools",
    url: "https://marketplace.visualstudio.com/items?itemName=pr0biex.codeascii",
    badge: "VS Code Marketplace",
    accentColor: "#22c55e",
    description:
      "Transform ordinary comments, section markers, and file headers into eye-catching ASCII typography directly inside your VS Code workspace.",
    keyFeatures: [
      "Multiple stylish ASCII font styles ready to preview",
      "Instant transformation via the VS Code command palette",
      "Automatic comment formatting for JS, Python, Go, and Swift",
      "Runs completely offline inside your editor",
    ],
    tags: ["VS Code Extension", "TypeScript", "Open Source", "Design Tools"],
    pricing: "Free VS Code Extension",
  },
];
