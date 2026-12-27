import "./store.css";
import type { CSSProperties, ReactNode } from "react";
import { CATEGORIES } from "@/lib/categories";
import { SITE_URL } from "@/lib/site";

// Absolute, because "/" on an app's own subdomain is that app's page.
const HOME = process.env.NODE_ENV === "production" ? SITE_URL : "/";

/** Header and footer of every store page. */
export function Shell({ children, tint }: { children: ReactNode; tint?: string }) {
  return (
    <div className="st" style={tint ? ({ "--tint": tint } as CSSProperties) : undefined}>
      <a className="st-skip" href="#main">Skip to content</a>
      <header className="st-top">
        <div className="st-in">
          <a className="st-brand" href={HOME}>
            <img src="/trexoo-mark-black.svg" alt="" width={20} height={20} />
            Trexoo
          </a>
          <nav aria-label="Main">
            <a href="/products">Apps</a>
            <a href="/free">Free tools</a>
            <a href="/support">Support</a>
          </nav>
        </div>
      </header>
      <main id="main">{children}</main>
      <footer className="st-foot">
        <div className="st-in">
          <div>
            <p><strong>Trexoo</strong></p>
            <p className="st-soft">Small Mac apps made by Akshat Naruka in India. Payments are handled by Dodo Payments.</p>
          </div>
          <div>
            <h2>Apps</h2>
            <ul>
              {CATEGORIES.map((c) => <li key={c.slug}><a href={`/category/${c.slug}`}>{c.name}</a></li>)}
              <li><a href="/free">Free tools and guides</a></li>
              <li><a href="/web">Web apps</a></li>
            </ul>
          </div>
          <div>
            <h2>Help</h2>
            <ul>
              <li><a href="/support">Support</a></li>
              <li><a href="/support#lost-key">Lost your key?</a></li>
              <li><a href="/downloads">Downloads</a></li>
            </ul>
          </div>
          <div>
            <h2>Small print</h2>
            <ul>
              <li><a href="/refund">Refunds</a></li>
              <li><a href="/privacy">Privacy</a></li>
              <li><a href="/terms">Terms</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

export function Faq({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="st-faq">
      {items.map((f) => (
        <details key={f.question}>
          <summary>{f.question}</summary>
          <p>{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

/** Structured data for search engines. "<" is escaped so the text can never close the script. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
