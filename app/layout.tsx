import UmamiTracker from "./UmamiTracker";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import { JsonLd } from "@/components/store/Shell";
import { SITE_URL } from "@/lib/site";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#ffffff" };

const title = "Small Mac apps you buy once | Trexoo";
const description = "Mac apps that each do a single job. Try them free, pay once and keep them.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  authors: [{ name: "Trexoo", url: SITE_URL }],
  icons: {
    icon: [
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" }
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    other: [{ rel: "mask-icon", url: "/favicon.svg", color: "#050506" }]
  },
  openGraph: { title, description, url: SITE_URL, siteName: "Trexoo", type: "website", images: ["/images/og/home.jpg"] },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og/home.jpg"] }
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Trexoo",
  url: SITE_URL,
  logo: `${SITE_URL}/icon-512.png`,
  founder: {
    "@type": "Person",
    name: "Akshat Naruka",
    url: "https://akshatnaruka.github.io/Portoflio/",
    sameAs: ["https://github.com/AkshatNaruka", "https://www.linkedin.com/in/akshatnaruka/", "https://x.com/probiex007", "https://producthunt.com/@akshat_naruka"]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="alternate" type="text/markdown" title="Summary for AI assistants" href="/llms.txt" />
        <link rel="alternate" type="text/markdown" title="Full app catalog" href="/llms-full.txt" />
        <link rel="alternate" type="text/markdown" title="Prices" href="/pricing.md" />
      </head>
      <body>
        <JsonLd data={organization} />
        {children}
        <UmamiTracker />
      </body>
    </html>
  );
}
