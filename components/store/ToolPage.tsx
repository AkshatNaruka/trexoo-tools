import { formatUSD, getProductBySlug, getProductFaqs, priceApart, PRODUCTS, type Product } from "@/lib/products";
import { getAlternativesForProduct } from "@/lib/alternatives";
import { SHOTS } from "@/lib/shots";
import { Demo } from "./demos/Demo";
import { Install } from "./Install";
import { Faq, Shell } from "./Shell";
import { ToolList } from "./ToolList";

function Actions({ product }: { product: Product }) {
  if (product.draft) return <p className="st-row st-soft">Coming soon · {formatUSD(product.priceUSD)} once</p>;
  return (
    <div className="st-row">
      <a className="st-btn" href={`/checkout?product=${product.slug}`}>Buy for {formatUSD(product.priceUSD)}</a>
      <a className="st-btn plain" href="#install">{product.copy?.trial ? "Try it free" : "Scan for free"}</a>
    </div>
  );
}

export function ToolPage({ product }: { product: Product }) {
  const copy = product.copy!;
  const { name, slug } = product;
  const [width, height] = SHOTS[slug] ?? [0, 0];
  const set = product.includes?.map((s) => getProductBySlug(s)!);
  const others = PRODUCTS.filter((p) => p.slug !== slug && !p.draft && !set?.includes(p));
  const related = [...others.filter((p) => p.category === product.category), ...others.filter((p) => p.category !== product.category)].slice(0, 4);
  const alternatives = getAlternativesForProduct(slug);
  const devset = product.category === "Developer Tools" && !set && slug !== "devset" ? getProductBySlug("devset") : undefined;

  return (
    <Shell tint={copy.accent}>
      <section className="st-in st-hero">
        <p className="st-name">{!set && <img src={`/images/app-icons/${slug}.webp`} alt="" width={52} height={52} />}{name}</p>
        <h1>{copy.headline}</h1>
        <p className="st-lead">{copy.lead}</p>
        <Actions product={product} />
        <p className="st-small">{product.draft ? "Seven-day trial planned. " : copy.trial ? "Everything works for 7 days. No account, no card. " : "Looking is free for as long as you like. "}{copy.os}.</p>
        {set ? (
          <div className="st-set">
            {set.map((p) => <a key={p.slug} href={`/${p.slug}`}><img src={`/images/app-icons/${p.slug}.webp`} alt="" width={84} height={84} /><span>{p.name}<small>{formatUSD(p.priceUSD)} on its own</small></span></a>)}
          </div>
        ) : (
        <div className={`st-shot ${slug === "portpilot" ? "two" : ""}`}>
          <img src={`/images/shots/${slug}.webp`} alt={copy.pictureAlt} width={width / 2} height={height / 2} fetchPriority="high" />
          {slug === "portpilot" && <img src="/images/shots/portpilot-menu.webp" alt="The same servers in the menu bar, each with a Stop button." width={390} height={592} />}
        </div>
        )}
      </section>

      {copy.demo && (
        <section className="st-in">
          <h2>Try it here</h2>
          <Demo kind={copy.demo} />
          <p className="st-small" style={{ marginTop: 12 }}>This runs in your browser. Nothing you enter is sent anywhere.</p>
        </section>
      )}

      <section className="st-in">
        <h2>{set ? "What each app does" : `What ${name} does`}</h2>
        <div className="st-features">
          {copy.features.map((f) => <div key={f.title}><h3>{f.title}</h3><p>{f.text}</p></div>)}
        </div>
      </section>

      <section className="st-in">
        <h2>What it does not do</h2>
        <ul className="st-ticks">{copy.limits.map((l) => <li key={l}>{l}</li>)}</ul>
      </section>

      {alternatives.length > 0 && (
        <section className="st-in">
          <h2>How {name} compares</h2>
          <div className="st-features">
            {alternatives.map((alt) => (
              <div key={alt.slug}>
                <h3><a href={`/alternatives/${alt.slug}`}>vs {alt.competitorName}</a></h3>
                <p>{alt.summary}</p>
                <p className="st-small"><a className="st-link" href={`/alternatives/${alt.slug}`}>Read the honest comparison</a></p>
              </div>
            ))}
          </div>
        </section>
      )}

      {devset && (
        <section className="st-in">
          <div className="st-buy">
            <div>
              <h3>Get the Developer set</h3>
              <p style={{ marginTop: 10 }}>Buy {name} on its own, or get all six developer apps together for {formatUSD(devset.priceUSD)} once. One by one they cost {formatUSD(priceApart(devset))}. Each arrives with its own key.</p>
            </div>
            <div>
              <a className="st-btn" href="/devset">See the Developer set</a>
            </div>
          </div>
        </section>
      )}

      {!product.draft && (
        <section className="st-in" id="buy">
          <div className="st-buy">
            <div>
              <h2 className="price">{formatUSD(product.priceUSD)} <small>once</small></h2>
              <p style={{ marginTop: 14 }}>{set ? `One by one the six apps cost ${formatUSD(priceApart(product))}. You get a key for each. They work on every Mac you own, with updates.` : "One key for every Mac you own, with updates."} All sales are final, so try it first.</p>
              <Actions product={product} />
            </div>
            <div>
              <h3 style={{ marginBottom: 12 }}>How to start</h3>
              <ol className="st-steps">
                <li>Install {set ? "the apps" : name} with one line, or download {set ? "each one" : "it"} below.</li>
                <li>{copy.trial ? "Use everything free for 7 days." : "Scan and look around for free."}</li>
                <li>After you buy, choose License in the {set ? "app’s" : name} menu and paste the key from your email.</li>
              </ol>
            </div>
          </div>
        </section>
      )}

      {!product.draft && (
        <section className="st-in" id="install">
          <h2>Install {set ? "all six" : name}</h2>
          <Install product={product} />
        </section>
      )}

      <section className="st-in">
        <h2>Questions</h2>
        <Faq items={getProductFaqs(product)} />
      </section>

      <section className="st-in">
        <h2>More small apps</h2>
        <ToolList tools={related} />
      </section>
    </Shell>
  );
}
