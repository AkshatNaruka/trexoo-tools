import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/store/Shell";
import { ToolList } from "@/components/store/ToolList";
import { ALTERNATIVES, getAlternativeBySlug } from "@/lib/alternatives";
import { getProductBySlug } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return ALTERNATIVES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const page = getAlternativeBySlug((await params).slug);
  if (!page) return {};
  return { title: `${page.title} | Trexoo`, description: page.summary, alternates: { canonical: `${SITE_URL}/alternatives/${page.slug}` } };
}

export default async function AlternativePage({ params }: PageProps) {
  const page = getAlternativeBySlug((await params).slug);
  const product = page && getProductBySlug(page.targetToolSlug);
  if (!page || !product) notFound();
  return (
    <Shell tint={product.copy?.accent}>
      <section className="st-in st-hero">
        <h1>{page.title}</h1>
        <p className="st-lead">{page.summary}</p>
      </section>
      <section className="st-in">
        <div className="st-two">
          <div>
            <h2>Choose {product.name} if</h2>
            <ul className="st-ticks">{page.chooseUs.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
          <div>
            <h2>Choose {page.competitorName} if</h2>
            <ul className="st-ticks">{page.chooseThem.map((t) => <li key={t}>{t}</li>)}</ul>
          </div>
        </div>
      </section>
      <section className="st-in">
        <h2>Have a look</h2>
        <ToolList tools={[product]} />
        <p className="st-small" style={{ marginTop: 16 }}>We make {product.name}, so we are not neutral. {page.competitorName} and other names belong to their owners, who have nothing to do with us.</p>
      </section>
    </Shell>
  );
}
