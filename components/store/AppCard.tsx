import { formatUSD, type Product } from "@/lib/products";

/** Leads from a free page to the app that does the same job every day. */
export function AppCard({ product, why }: { product: Product; why: string }) {
  return (
    <aside className="st-appcard">
      <img src={`/images/app-icons/${product.slug}.webp`} alt="" width={64} height={64} />
      <div>
        <h2>{product.name} does this for you</h2>
        <p className="st-soft">{why} {formatUSD(product.priceUSD)} once, for your Mac.</p>
      </div>
      <a className="st-btn" href={`/${product.slug}`}>See {product.name}</a>
    </aside>
  );
}
