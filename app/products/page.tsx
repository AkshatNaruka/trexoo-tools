import { Metadata } from "next";
import { PRODUCTS } from "@/lib/products";
import { TrexooCatalogPage } from "@/components/home/TrexooCatalogPage";

export const metadata: Metadata = {
  title: "Catalog — 13 Native macOS Utilities | Trexoo",
  description:
    "13 standalone Apple Silicon & Intel native utilities. Zero subscriptions, 100% offline. Pay $2.99–$14.99 once.",
  alternates: {
    canonical: "https://tools.saasuji.com/products",
  },
  openGraph: {
    title: "Catalog — 13 Native macOS Utilities | Trexoo",
    description:
      "13 standalone native Mac utilities. 100% offline, zero subscriptions.",
    url: "https://tools.saasuji.com/products",
    siteName: "Trexoo",
    type: "website",
  },
};

export default function ProductsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Native Apple Apps — macOS & iOS Utilities",
    description:
      "13 Standalone native Mac & iOS utilities. 100% offline, zero subscriptions.",
    url: "https://tools.saasuji.com/products",
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PRODUCTS.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        url: `https://tools.saasuji.com/${p.slug}`,
        description: p.description,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TrexooCatalogPage />
    </>
  );
}
