import { Metadata } from "next";
import { notFound } from "next/navigation";
import { AppCard } from "@/components/store/AppCard";
import { CopyLine } from "@/components/store/Install";
import { JsonLd, Shell } from "@/components/store/Shell";
import { getFreeTool } from "@/lib/free-tools";
import { type Block, getGuide, GUIDES } from "@/lib/guides";
import { getProductBySlug } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const guide = getGuide((await params).slug);
  if (!guide) return {};
  const url = `${SITE_URL}/guides/${guide.slug}`;
  return { title: `${guide.title} | Trexoo`, description: guide.answer, alternates: { canonical: url }, openGraph: { title: guide.title, description: guide.answer, url, siteName: "Trexoo", type: "article", images: [`${SITE_URL}/images/og/${guide.app}.jpg`] } };
}

function Part({ block }: { block: Block }) {
  if ("h" in block) return <h2>{block.h}</h2>;
  if ("command" in block) return <CopyLine text={block.command} />;
  if ("steps" in block) return <ol className="st-steps">{block.steps.map((s) => <li key={s}>{s}</li>)}</ol>;
  if ("list" in block) return <ul>{block.list.map((s) => <li key={s}>{s}</li>)}</ul>;
  return <p>{block.p}</p>;
}

export default async function GuidePage({ params }: PageProps) {
  const guide = getGuide((await params).slug);
  const app = guide && getProductBySlug(guide.app);
  if (!guide || !app) notFound();
  const free = guide.free ? getFreeTool(guide.free) : undefined;
  return (
    <Shell tint={app.copy?.accent}>
      <section className="st-in st-hero">
        <div className="st-doc">
          <h1>{guide.title}</h1>
          <p className="st-lead">{guide.answer}</p>
          {free && <div className="st-row"><a className="st-btn" href={`/free/${free.slug}`}>Do it now in your browser</a></div>}
          {guide.blocks.map((b, i) => <Part key={i} block={b} />)}
          {guide.sources && <p className="st-small" style={{ marginTop: 32 }}>Source: {guide.sources.map((s) => <a key={s.url} className="st-link" href={s.url}>{s.name}</a>)}</p>}
        </div>
      </section>
      <section className="st-in"><AppCard product={app} why={guide.why} /></section>
      <section className="st-in">
        <h2>More guides</h2>
        <ul className="st-ticks">{GUIDES.filter((g) => g !== guide).map((g) => <li key={g.slug}><a className="st-link" href={`/guides/${g.slug}`}>{g.title}</a></li>)}</ul>
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: guide.title, description: guide.answer, datePublished: guide.date, dateModified: guide.date, author: { "@type": "Person", name: "Akshat Naruka" }, publisher: { "@type": "Organization", name: "Trexoo" }, mainEntityOfPage: `${SITE_URL}/guides/${guide.slug}` }} />
    </Shell>
  );
}
