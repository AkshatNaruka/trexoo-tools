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
  const description = `${product.description} ${formatUSD(product.priceUSD)} once, no subscription.`;
  const url = `${SITE_URL}/${product.slug}`;
  const images = product.copy ? [{ url: `${SITE_URL}/images/og/${product.slug}.jpg`, width: 1200, height: 630 }] : [`${SITE_URL}/og.png`];
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: product.draft ? { index: false } : undefined,
    openGraph: { title, description, url, siteName: "Trexoo", type: "website", images },
    twitter: { card: "summary_large_image", title, description, images }
  };
}

export default async function ProductPage({ params }: PageProps) {
  const product = getProductBySlug((await params).slug);
  if (!product) notFound();

  return (
    <>
      {!product.draft && (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: product.name,
          description: product.description,
          applicationCategory: "UtilitiesApplication",
          operatingSystem: product.copy?.os ?? "macOS 14 or later",
          softwareVersion: product.copy?.version,
          url: `${SITE_URL}/${product.slug}`,
          downloadUrl: product.downloadUrl,
          screenshot: product.image && `${SITE_URL}${product.image}`,
          offers: { "@type": "Offer", price: product.priceUSD.toFixed(2), priceCurrency: "USD", availability: "https://schema.org/InStock" }
        }} />
      )}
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
