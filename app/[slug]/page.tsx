import { Metadata } from "next";
import { notFound } from "next/navigation";
import NotchSite from "@/components/notchly/NotchSite";
import { JsonLd } from "@/components/store/Shell";
import { ToolPage } from "@/components/store/ToolPage";
import { formatUSD, getProductBySlug, getProductFaqs, PRODUCTS } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const product = getProductBySlug((await params).slug);
  if (!product) return { title: "Page not found | Trexoo" };
  const title = `${product.name}: ${product.line} | Trexoo`;
  const price = product.paused ? "Currently free." : `${product.draft ? "Coming soon for " : ""}${formatUSD(product.priceUSD)} once.`;
  const description = `${product.description} ${price}`;
  const url = `${SITE_URL}/${product.slug}`;
  const images = product.copy ? [{ url: `${SITE_URL}/images/og/${product.slug}.jpg`, width: 1200, height: 630 }] : [`${SITE_URL}/og.png`];
  return {
    title,
    description,
    alternates: { canonical: url, types: { "text/markdown": `${url}/llms.txt` } },
    openGraph: { title, description, url, siteName: "Trexoo", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images }
  };
}

export default async function ProductPage({ params }: PageProps) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: product.name,
        description: product.description,
        applicationCategory: product.category === "Developer Tools" ? "DeveloperApplication" : "UtilitiesApplication",
        publisher: { "@type": "Organization", name: "Trexoo", url: SITE_URL },
        operatingSystem: product.copy?.os ?? "macOS 13 or later, Apple silicon or Intel",
        softwareVersion: product.copy?.version || (product.slug === "notchly" ? "1.3.2" : undefined),
        url: `${SITE_URL}/${product.slug}`,
        downloadUrl: product.draft || product.accessModel !== "free-pro" ? undefined : product.downloadUrl,
        screenshot: product.image && `${SITE_URL}${product.image}`,
        offers: product.draft || product.paused ? undefined : { "@type": "Offer", price: product.priceUSD.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock" }
      }} />
      {product.copy ? (
        <>
          <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: getProductFaqs(product).map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />
          <ToolPage product={product} />
        </>
      ) : (
        <>
          <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@1&display=swap" />
          <NotchSite />
        </>
      )}
    </>
  );
}
