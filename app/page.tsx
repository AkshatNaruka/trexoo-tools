import { Metadata } from "next";
import { TrexooStudioHome } from "@/components/home/TrexooStudioHome";

export const metadata: Metadata = {
  title: "Trexoo — 13 Native macOS Utilities · Owned Forever",
  description:
    "Independent macOS & iOS software studio. Thirteen single-purpose native Swift utilities sold individually ($2.99–$14.99 once). Zero subscriptions, 100% offline.",
  alternates: {
    canonical: "https://mac.everytools.top",
  },
  openGraph: {
    title: "Trexoo — 13 Native macOS Utilities · Owned Forever",
    description:
      "Thirteen standalone native Mac utilities. Zero subscriptions, 100% offline execution.",
    url: "https://mac.everytools.top",
    siteName: "Trexoo",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Trexoo — 13 Native macOS Utilities · Owned Forever",
    description:
      "Small, sharp macOS tools written in Swift. Pay $2.99 to $14.99 once and own forever.",
  },
};

export default function HomePage() {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Trexoo",
    url: "https://mac.everytools.top",
    description:
      "Independent technology studio crafting standalone native macOS & iOS utilities with zero subscriptions.",
    logo: "https://mac.everytools.top/icon.png",
    sameAs: ["https://x.com/trexooai"],
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Trexoo",
    url: "https://mac.everytools.top",
    description: "13 standalone native macOS utilities sold individually for life.",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <TrexooStudioHome />
    </>
  );
}
