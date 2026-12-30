import { CATEGORIES } from "@/lib/categories";
import { formatUSD, type Product } from "@/lib/products";
import { SHOTS } from "@/lib/shots";
import { TOOL_COPY } from "@/lib/tool-copy";

/** The app's icon, or the icons of the apps in a set. */
function Icon({ product, size }: { product: Product; size: number }) {
  if (!product.includes) return <img className="icon" src={`/images/app-icons/${product.slug}.webp`} alt="" width={size} height={size} loading="lazy" />;
  return <span className="st-icons" style={{ width: size === 128 ? 250 : size }}>{product.includes.map((s) => <img key={s} src={`/images/app-icons/${s}.webp`} alt="" width={size / 2} height={size / 2} loading="lazy" />)}</span>;
}

export function ToolList({ tools }: { tools: Product[] }) {
  return (
    <ul className="st-list">
      {tools.map((p) => (
        <li key={p.slug}>
          <a href={`/${p.slug}`}>
            <Icon product={p} size={56} />
            <div>
              <strong>{p.name}</strong>
              <span>{p.line}</span>
            </div>
            <b>{p.draft ? `Soon · ${formatUSD(p.priceUSD)}` : p.paused ? "Free" : formatUSD(p.priceUSD)}</b>
          </a>
        </li>
      ))}
    </ul>
  );
}

/** The same list with a look at each app. Use it where people choose, and ToolList where space is short. */
export function ToolGallery({ tools }: { tools: Product[] }) {
  return (
    <ul className="st-gallery">
      {tools.map((p) => {
        const shot = SHOTS[p.slug];
        return (
          <li key={p.slug}>
            <a href={`/${p.slug}`}>
              <div className="look" style={{ "--tint": TOOL_COPY[p.slug]?.accent ?? (p.slug === "notchly" ? "#2563eb" : "#1d1d1f") } as React.CSSProperties}>
                {shot
                  ? <img src={`/images/shots/small/${p.slug}.webp`} alt="" width={1100} height={Math.round((1100 * shot[1]) / shot[0])} loading="lazy" />
                  : <Icon product={p} size={128} />}
              </div>
              <div className="about">
                <strong>{p.name}</strong>
                <b>{p.draft ? `Soon · ${formatUSD(p.priceUSD)}` : p.paused ? "Free" : formatUSD(p.priceUSD)}</b>
                <span>{p.line}</span>
              </div>
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function CategoryFilter({ current }: { current?: string }) {
  return (
    <nav className="st-filter" aria-label="Kinds of apps">
      <a href="/products" aria-current={current ? undefined : "page"}>All</a>
      {CATEGORIES.map((c) => (
        <a key={c.slug} href={`/category/${c.slug}`} aria-current={c.slug === current ? "page" : undefined}>{c.name}</a>
      ))}
    </nav>
  );
}
