import { Metadata } from "next";
import { LostKey } from "@/components/store/LostKey";
import { Faq, Shell } from "@/components/store/Shell";
import { GENERAL_FAQS } from "@/lib/faqs";
import { getProductBySlug } from "@/lib/products";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support | Trexoo",
  description: "Get help with a Trexoo app, find a lost key or ask for a refund.",
  alternates: { canonical: `${SITE_URL}/support` }
};

export default async function SupportPage({ searchParams }: { searchParams: Promise<{ app?: string | string[] }> }) {
  const { app } = await searchParams;
  const product = typeof app === "string" ? getProductBySlug(app) : undefined;
  const subject = encodeURIComponent(product ? `Help with ${product.name}` : "Help with a Trexoo app");
  return (
    <Shell tint={product?.copy?.accent}>
      <section className="st-in st-hero">
        {product && !product.includes && <p className="st-name"><img src={`/images/app-icons/${product.slug}.webp`} alt="" width={52} height={52} />{product.name}</p>}
        <h1>How can we help?</h1>
        <p className="st-lead">Write to us and tell us what you did, what happened, and which version of macOS you use. Akshat, who makes the apps, reads every message.</p>
        <div className="st-row"><a className="st-btn" href={`mailto:${SUPPORT_EMAIL}?subject=${subject}`}>Write an email</a></div>
        <p className="st-small">{SUPPORT_EMAIL}</p>
      </section>
      <section className="st-in" id="lost-key">
        <h2>Lost your key?</h2>
        <LostKey />
      </section>
      <section className="st-in">
        <h2>Questions</h2>
        <Faq items={GENERAL_FAQS} />
      </section>
    </Shell>
  );
}
