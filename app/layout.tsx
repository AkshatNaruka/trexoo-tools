import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MainContainer } from "@/components/MainContainer";

export const viewport: Viewport = {
  themeColor: "#07090e",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5
};

export const metadata: Metadata = {
  title: "Trexoo.ai — Native iOS & macOS Micro-Tools | Lifetime Purchases",
  description:
    "Stop paying monthly subscriptions. Discover ultra-focused, blisteringly fast native macOS & iOS micro-tools. 100% offline, privacy-first, pay once and own forever.",
  keywords: [
    "macOS tools",
    "iOS utilities",
    "one-time purchase apps",
    "offline macOS apps",
    "Notchly",
    "PortPilot",
    "JSONLens",
    "HashCheck",
    "SubnetMate"
  ],
  authors: [{ name: "Trexoo Lab", url: "https://mac.everytools.top" }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "mask-icon", url: "/favicon.svg", color: "#050506" }],
  },
  openGraph: {
    title: "Trexoo.ai — Small Useful Native iOS & macOS Tools",
    description: "One problem. One native workflow. Instant result. Lifetime unlock. Zero subscriptions.",
    url: "https://mac.everytools.top",
    siteName: "Trexoo.ai",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Trexoo.ai — Native iOS & macOS Micro-Tools",
    description: "Stop paying monthly subscriptions. Pay once and own your tools forever."
  }
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://mac.everytools.top/#website",
      "url": "https://mac.everytools.top",
      "name": "Trexoo",
      "description": "Native macOS & iOS micro-tools and cloud SaaS applications. Zero subscriptions, 100% offline, privacy-first.",
      "publisher": {
        "@id": "https://mac.everytools.top/#organization"
      }
    },
    {
      "@type": "Organization",
      "@id": "https://mac.everytools.top/#organization",
      "name": "Trexoo",
      "url": "https://mac.everytools.top",
      "logo": "https://mac.everytools.top/icon.svg",
      "founder": {
        "@type": "Person",
        "name": "Akshat Naruka",
        "url": "https://akshatnaruka.github.io/Portoflio/",
        "sameAs": [
          "https://github.com/AkshatNaruka",
          "https://www.linkedin.com/in/akshatnaruka/",
          "https://x.com/probiex007",
          "https://producthunt.com/@akshat_naruka"
        ]
      }
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://mac.everytools.top/#application",
      "name": "Trexoo Standalone Utilities Suite",
      "operatingSystem": "macOS 13.0+, iOS 16.0+",
      "applicationCategory": "DeveloperApplication, UtilitiesApplication",
      "offers": {
        "@type": "AggregateOffer",
        "priceCurrency": "USD",
        "lowPrice": "2.99",
        "highPrice": "14.99",
        "offerCount": "13"
      },
      "publisher": {
        "@id": "https://mac.everytools.top/#organization"
      }
    }
  ]
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap"
          rel="stylesheet"
        />
        <link rel="alternate" type="text/markdown" title="LLM-friendly version" href="/llms.txt" />
        <link rel="alternate" type="text/markdown" title="Full LLM documentation" href="/llms-full.txt" />
        <link rel="alternate" type="text/markdown" title="Machine-readable pricing" href="/pricing.md" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <div className="ambient-glow" />
        <Header />
        <MainContainer>{children}</MainContainer>
        <Footer />
      </body>
    </html>
  );
}
