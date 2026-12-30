import { Metadata } from "next";
import { Faq, JsonLd, Shell } from "@/components/store/Shell";
import { CategoryFilter, ToolGallery } from "@/components/store/ToolList";
import { GENERAL_FAQS } from "@/lib/faqs";
import { FREE_TOOLS } from "@/lib/free-tools";
import { formatUSD, getProductBySlug, PRODUCTS } from "@/lib/products";
import { SHOTS } from "@/lib/shots";
import { SITE_URL } from "@/lib/site";

const prices = PRODUCTS.filter((p) => !p.draft && !p.paused).map((p) => p.priceUSD);
const lead = `Each one does a single job well. Free + Pro utilities and one-time purchase Mac apps from ${formatUSD(Math.min(...prices))} to ${formatUSD(Math.max(...prices))}. No subscriptions, no trials.`;

export const metadata: Metadata = {
  title: "Small Mac apps you buy once | Trexoo",
  description: lead,
  alternates: { canonical: SITE_URL }
};

/** The two apps at the top. The list below shows the others. */
const LEAD = ["imageshrink", "spaceex"];

export default function HomePage() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <h1>Small Mac apps you buy once</h1>
        <p className="st-lead">{lead}</p>
        <div className="st-row"><a className="st-btn" href="#apps">See the apps</a></div>
        <div className="st-lead2">
          {LEAD.map((slug, i) => {
            const p = getProductBySlug(slug)!;
            return (
              <a key={slug} href={`/${slug}`} style={{ "--tint": p.copy!.accent } as React.CSSProperties}>
                <img src={`/images/shots/${slug}.webp`} alt={p.copy!.pictureAlt} width={SHOTS[slug][0] / 2} height={SHOTS[slug][1] / 2} fetchPriority={i ? undefined : "high"} />
                <strong>{p.name}</strong>
                <span>{p.line}. {formatUSD(p.priceUSD)} once.</span>
              </a>
            );
          })}
        </div>
      </section>

      <section className="st-in" id="apps">
        <h2>More apps</h2>
        <CategoryFilter />
        <ToolGallery tools={PRODUCTS.filter((p) => !LEAD.includes(p.slug))} />
      </section>

      <section className="st-in">
        <h2>Need it only once?</h2>
        <p className="st-soft" style={{ margin: "-14px 0 20px" }}>These are free and run in your browser. Nothing is uploaded.</p>
        <div className="st-filter">{FREE_TOOLS.map((t) => <a key={t.slug} href={`/free/${t.slug}`}>{t.name}</a>)}</div>
      </section>

      <section className="st-in">
        <h2>The same with every app</h2>
        <div className="st-features four">
          <div><h3>One price</h3><p>No subscription and no upgrade fees. Updates are included.</p></div>
          <div><h3>Your files stay with you</h3><p>The apps do their work on your Mac. There are no accounts and no uploads.</p></div>
          <div><h3>No trials, no lock-in</h3><p>Free + Pro apps stay usable forever. One-time apps include a 7-day compatibility guarantee.</p></div>
          <div><h3>A person answers</h3><p>The maker of the apps reads every message.</p></div>
        </div>
      </section>

      <section className="st-in">
        <h2>Questions</h2>
        <Faq items={GENERAL_FAQS} />
      </section>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: PRODUCTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE_URL}/${p.slug}` })) }} />
    </Shell>
  );
}
