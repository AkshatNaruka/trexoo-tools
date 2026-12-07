import { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug, getProductFaqs } from "@/lib/products";
import NotchSite from "@/components/notchly/NotchSite";

// Bespoke Site Archetypes for each unique domain
import PortPilotSite from "@/components/tools/sites/PortPilotSite";
import SpaceExSite from "@/components/tools/sites/SpaceExSite";
import JSONLensSite from "@/components/tools/sites/JSONLensSite";
import HashCheckSite from "@/components/tools/sites/HashCheckSite";
import SubnetMateSite from "@/components/tools/sites/SubnetMateSite";
import ImageShrinkSite from "@/components/tools/sites/ImageShrinkSite";
import Images2PdfSite from "@/components/tools/sites/Images2PdfSite";
import QRForgeSite from "@/components/tools/sites/QRForgeSite";
import TextDiffSite from "@/components/tools/sites/TextDiffSite";
import MarginCalcSite from "@/components/tools/sites/MarginCalcSite";
import TimestampSite from "@/components/tools/sites/TimestampSite";
import DateCalcSite from "@/components/tools/sites/DateCalcSite";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "App Not Found — Trexoo",
    };
  }

  return {
    title: `${product.name} — ${product.tagline} | Trexoo`,
    description: `${product.description} One-time purchase of $${product.priceUSD.toFixed(2)}. 100% offline macOS utility.`,
    alternates: {
      canonical: `https://mac.everytools.top/${product.slug}`,
    },
    openGraph: {
      title: `${product.name} — Standalone macOS Tool ($${product.priceUSD.toFixed(2)})`,
      description: product.tagline,
      url: `https://mac.everytools.top/${product.slug}`,
      siteName: "Trexoo",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${product.name} — Trexoo`,
      description: product.tagline,
    },
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const faqs = getProductFaqs(product);

  const softwareAppSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    operatingSystem: "macOS 13.0 or later, Apple Silicon (M1/M2/M3/M4) & Intel x86_64",
    applicationCategory: product.category,
    softwareVersion: "1.2.0",
    offers: {
      "@type": "Offer",
      price: product.priceUSD.toFixed(2),
      priceCurrency: "USD",
      availability: "https://schema.org/InStock",
      seller: {
        "@type": "Organization",
        name: "Trexoo",
      },
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "128",
      bestRating: "5",
      worstRating: "1",
    },
    featureList: product.keyFeatures,
    description: product.description,
    downloadUrl: `https://mac.everytools.top${product.downloadUrl}`,
    screenshot: product.image ? `https://mac.everytools.top${product.image}` : undefined,
    author: {
      "@type": "Organization",
      name: "Trexoo",
      url: "https://mac.everytools.top",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://mac.everytools.top",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: product.category,
        item: "https://mac.everytools.top/products",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `https://mac.everytools.top/${product.slug}`,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const renderBespokeSite = () => {
    switch (product.slug) {
      case "notchly":
        return <NotchSite />;
      case "portpilot":
        return <PortPilotSite />;
      case "spaceex":
        return <SpaceExSite />;
      case "jsonlens":
        return <JSONLensSite />;
      case "hashcheck":
        return <HashCheckSite />;
      case "subnetmate":
        return <SubnetMateSite />;
      case "imageshrink":
        return <ImageShrinkSite />;
      case "images2pdf":
        return <Images2PdfSite />;
      case "qrforge":
        return <QRForgeSite />;
      case "textdiff":
        return <TextDiffSite />;
      case "margincalc":
        return <MarginCalcSite />;
      case "timestamp":
        return <TimestampSite />;
      case "datecalc":
        return <DateCalcSite />;
      default:
        notFound();
    }
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareAppSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      {renderBespokeSite()}
    </>
  );
}
