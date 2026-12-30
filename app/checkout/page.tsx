import { Metadata } from "next";
import { CheckoutForm } from "@/components/store/CheckoutForm";
import { Shell } from "@/components/store/Shell";
import { ToolList } from "@/components/store/ToolList";
import { formatUSD, getProductBySlug, PRODUCTS } from "@/lib/products";
import { storeReadiness } from "@/lib/readiness";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Buy an app | Trexoo", robots: { index: false } };

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ product?: string | string[] }> }) {
  const asked = (await searchParams).product;
  const product = typeof asked === "string" ? getProductBySlug(asked) : undefined;

  if (product?.draft || product?.paused) return (
    <Shell>
      <section className="st-in st-hero">
        <h1>{product.draft ? `${product.name} is coming soon` : "You do not need to buy it now"}</h1>
        <p className="st-lead">{product.paused ?? `Planned price: ${formatUSD(product.priceUSD)} once.`}</p>
        <a className="st-btn" href={product.draft ? `/${product.slug}` : product.downloadUrl}>{product.draft ? "Preview" : "Download"} {product.name}</a>
      </section>
    </Shell>
  );
  if (!product) {
    return (
      <Shell>
        <section className="st-in st-hero">
          <h1>Which app would you like?</h1>
          <p className="st-lead">{asked ? "We do not sell an app with that name. These are the ones we have." : "Choose one to see what it does and buy it."}</p>
        </section>
        <section className="st-in" style={{ paddingTop: 0 }}><ToolList tools={PRODUCTS.filter((p) => !p.draft && !p.paused)} /></section>
      </Shell>
    );
  }

  const { name, slug } = product;
  return (
    <Shell tint={product.copy?.accent}>
      <section className="st-in st-hero">
        <div className="st-two">
          <div>
            <p className="st-name">{!product.includes && <img src={`/images/app-icons/${slug}.webp`} alt="" width={52} height={52} />}{name}</p>
            <h1>{formatUSD(product.priceUSD)}, once</h1>
            <p className="st-lead">{product.line}</p>
            <ul className="st-ticks" style={{ marginTop: 26 }}>
              <li>Your {product.includes ? "six keys and download links arrive" : "key arrives"} by email, a moment after you pay.</li>
              <li>Runs on {product.copy?.os ?? "macOS 13 or later, Apple silicon or Intel"}. The installer checks your Mac before installing.</li>
              <li>Updates are included. There is no subscription.</li>
              <li>
                {product.accessModel === "free-pro"
                  ? "Use the free version first. Pro upgrades are final unless something goes wrong. "
                  : "One-time purchase, no trial. If it cannot run on your Mac or does not match its page, write within 7 days. "}
                <a className="st-link" href="/refund">Read more</a>
              </li>
            </ul>
          </div>
          <div className="st-demo">
            {storeReadiness().ready ? <CheckoutForm slug={slug} /> : (
              <div style={{ display: "grid", gap: 14 }}>
                <h2 style={{ fontSize: "1.4rem" }}>Buying is paused for a moment</h2>
                <p>We are working on the shop, so you cannot pay right now. {product.accessModel === "free-pro" ? `You can download and use the free version of ${name} and unlock Pro later.` : "Please try again soon."}</p>
                <div className="st-row">
                  {product.accessModel === "free-pro" && <a className="st-btn" href={`/${slug}#install`}>Download free</a>}
                  <a className="st-link" href={`mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`Buying ${name}`)}`}>Tell me when it is back</a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </Shell>
  );
}
