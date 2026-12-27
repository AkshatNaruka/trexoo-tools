import { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppCard } from "@/components/store/AppCard";
import { Demo } from "@/components/store/demos/Demo";
import { Faq, JsonLd, Shell } from "@/components/store/Shell";
import { FREE_TOOLS, getFreeTool } from "@/lib/free-tools";
import { getProductBySlug } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return FREE_TOOLS.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const tool = getFreeTool((await params).slug);
  if (!tool) return {};
  const url = `${SITE_URL}/free/${tool.slug}`, title = `${tool.heading}, free | Trexoo`;
  return { title, description: tool.lead, alternates: { canonical: url }, openGraph: { title, description: tool.lead, url, siteName: "Trexoo", type: "website", images: [`${SITE_URL}/images/og/${tool.app}.jpg`] } };
}

export default async function FreeToolPage({ params }: PageProps) {
  const tool = getFreeTool((await params).slug);
  const app = tool && getProductBySlug(tool.app);
  if (!tool || !app) notFound();
  return (
    <Shell tint={app.copy?.accent}>
      <section className="st-in st-hero">
        <h1>{tool.heading}</h1>
        <p className="st-lead">{tool.lead}</p>
      </section>
      <section className="st-in" style={{ paddingTop: 0 }}><Demo kind={tool.demo} start={tool.start} /></section>
      <section className="st-in"><AppCard product={app} why={tool.why} /></section>
      <section className="st-in"><h2>Good to know</h2><Faq items={tool.notes} /></section>
      <section className="st-in">
        <h2>More free tools</h2>
        <div className="st-filter">{FREE_TOOLS.filter((t) => t !== tool).map((t) => <a key={t.slug} href={`/free/${t.slug}`}>{t.name}</a>)}</div>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: tool.heading, description: tool.lead, url: `${SITE_URL}/free/${tool.slug}`, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } }} />
    </Shell>
  );
}
