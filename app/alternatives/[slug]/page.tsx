import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ALTERNATIVES, getAlternativeBySlug } from "@/lib/alternatives";
import { getProductBySlug } from "@/lib/products";
import { ProductCard } from "@/components/ProductCard";
import { 
  ArrowLeft, 
  Check, 
  X, 
  CheckCircle2, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Lock, 
  Download, 
  Terminal,
  Cpu
} from "lucide-react";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ALTERNATIVES.map((alt) => ({
    slug: alt.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const alt = getAlternativeBySlug(slug);

  if (!alt) {
    return { title: "Comparison Not Found — Trexoo.ai" };
  }

  return {
    title: `${alt.title} | Trexoo.ai`,
    description: alt.metaDescription,
    alternates: {
      canonical: `https://mac.everytools.top/alternatives/${alt.slug}`,
    },
    openGraph: {
      title: alt.title,
      description: alt.metaDescription,
      url: `https://mac.everytools.top/alternatives/${alt.slug}`,
      siteName: "Trexoo.ai",
      type: "article",
    },
    twitter: {
      card: "summary_large_image",
      title: alt.title,
      description: alt.tagline,
    },
  };
}

export default async function AlternativePage({ params }: PageProps) {
  const { slug } = await params;
  const alt = getAlternativeBySlug(slug);

  if (!alt) {
    notFound();
  }

  const tool = getProductBySlug(alt.targetToolSlug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": tool?.name || "Trexoo Tool",
    "description": alt.metaDescription,
    "offers": {
      "@type": "Offer",
      "price": tool?.priceUSD.toString() || "9.99",
      "priceCurrency": "USD",
      "availability": "https://schema.org/InStock",
    },
    "breadcrumb": {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://mac.everytools.top",
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Alternatives",
          "item": "https://mac.everytools.top/#catalog",
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": `${alt.competitorName} Alternative`,
          "item": `https://mac.everytools.top/alternatives/${alt.slug}`,
        },
      ],
    },
    "mainEntity": {
      "@type": "FAQPage",
      "mainEntity": alt.faqs.map((faq) => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer,
        },
      })),
    },
  };

  return (
    <div style={{ paddingTop: "40px", paddingBottom: "100px" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="container">
        {/* Breadcrumbs */}
        <nav
          aria-label="Breadcrumb"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.8rem",
            color: "var(--text-muted)",
            marginBottom: "32px",
            fontFamily: "var(--font-mono)",
          }}
        >
          <Link href="/" style={{ color: "var(--text-secondary)" }}>
            Home
          </Link>
          <ChevronRight size={12} />
          <span style={{ color: "var(--text-secondary)" }}>Alternatives</span>
          <ChevronRight size={12} />
          <span style={{ color: "var(--text-primary)" }}>{alt.competitorName}</span>
        </nav>

        {/* Hero */}
        <div style={{ maxWidth: "840px", marginBottom: "48px" }}>
          <span className="badge badge-emerald" style={{ marginBottom: "16px" }}>
            Direct Alternative Comparison
          </span>
          <h1
            style={{
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.15,
              color: "#ffffff",
              marginBottom: "16px",
            }}
          >
            {alt.title}
          </h1>
          <p
            style={{
              fontSize: "1.1rem",
              color: "var(--text-secondary)",
              lineHeight: 1.6,
              marginBottom: "24px",
            }}
          >
            {alt.summary}
          </p>

          {/* Pricing Highlight Pill */}
          <div
            className="x-card"
            style={{
              padding: "16px 20px",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "16px",
              background: "#0c0c0c",
            }}
          >
            <div>
              <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                TREXOO LIFETIME PRICING
              </div>
              <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#10b981", fontFamily: "var(--font-mono)" }}>
                {alt.pricingComparison.trexooPrice}
              </div>
            </div>

            <div style={{ width: "1px", height: "30px", background: "var(--border-color)" }} />

            <div>
              <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                TYPICAL SUBSCRIPTION
              </div>
              <div style={{ fontSize: "1rem", fontWeight: 600, color: "#f43f5e", textDecoration: "line-through", fontFamily: "var(--font-mono)" }}>
                {alt.pricingComparison.competitorPrice}
              </div>
            </div>

            <div style={{ width: "1px", height: "30px", background: "var(--border-color)" }} />

            <div style={{ fontSize: "0.85rem", color: "#ffffff", fontWeight: 500 }}>
              ✨ {alt.pricingComparison.savingsNote}
            </div>
          </div>
        </div>

        {/* Metrics Benchmark Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "16px",
            marginBottom: "56px",
          }}
        >
          {alt.metrics.map((m, idx) => (
            <div
              key={idx}
              className="x-card"
              style={{ padding: "20px" }}
            >
              <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "8px" }}>
                {m.label.toUpperCase()}
              </div>
              <div style={{ fontSize: "1rem", fontWeight: 700, color: "#10b981", marginBottom: "4px" }}>
                {m.trexooValue}
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
                vs {m.competitorValue}
              </div>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div style={{ marginBottom: "64px" }}>
          <h2
            style={{
              fontSize: "1.3rem",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              marginBottom: "20px",
            }}
          >
            Feature-by-Feature Breakdown
          </h2>

          <div className="x-card" style={{ overflow: "hidden" }}>
            <table className="comparison-table">
              <thead>
                <tr>
                  <th style={{ width: "30%" }}>CAPABILITY</th>
                  <th style={{ width: "35%", color: "#ffffff" }}>{tool?.name || "Trexoo Native"}</th>
                  <th style={{ width: "35%" }}>{alt.competitorName}</th>
                </tr>
              </thead>
              <tbody>
                {alt.comparisons.map((c, idx) => (
                  <tr key={idx}>
                    <td style={{ fontWeight: 600, color: "#ffffff" }}>{c.feature}</td>
                    <td style={{ color: "#10b981" }}>
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "8px" }}>
                        <Check size={16} style={{ marginTop: "3px", flexShrink: 0 }} />
                        <span>{c.trexooTool}</span>
                      </div>
                    </td>
                    <td style={{ color: "var(--text-secondary)" }}>
                      <span>{c.competitor}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Editorial Analysis */}
        <div
          className="x-card"
          style={{
            padding: "32px",
            marginBottom: "64px",
            borderLeft: "2px solid #ffffff",
          }}
        >
          <div
            style={{
              fontSize: "0.75rem",
              fontFamily: "var(--font-mono)",
              color: "var(--text-muted)",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
              marginBottom: "12px",
            }}
          >
            Technical Verdict
          </div>
          <p
            style={{
              fontSize: "1rem",
              color: "#cccccc",
              lineHeight: 1.7,
            }}
          >
            {alt.editorialAnalysis}
          </p>
        </div>

        {/* Target Tool Card */}
        {tool && (
          <div style={{ marginBottom: "64px" }}>
            <h2
              style={{
                fontSize: "1.3rem",
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                marginBottom: "20px",
              }}
            >
              Get {tool.name} Today
            </h2>
            <div style={{ maxWidth: "480px" }}>
              <ProductCard product={tool} />
            </div>
          </div>
        )}

        {/* FAQ Section */}
        {alt.faqs && alt.faqs.length > 0 && (
          <div style={{ maxWidth: "800px" }}>
            <h2
              style={{
                fontSize: "1.3rem",
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                marginBottom: "20px",
              }}
            >
              Frequently Asked Questions
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {alt.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="x-card"
                  style={{ padding: "20px 24px" }}
                >
                  <h3
                    style={{
                      fontSize: "0.95rem",
                      fontWeight: 600,
                      color: "#ffffff",
                      marginBottom: "8px",
                    }}
                  >
                    {faq.question}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.6,
                    }}
                  >
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Other Alternative Comparisons */}
        <div style={{ maxWidth: "800px", marginTop: "48px", paddingTop: "36px", borderTop: "1px solid rgba(255, 255, 255, 0.08)" }}>
          <h2
            style={{
              fontSize: "1.2rem",
              fontWeight: 700,
              color: "#ffffff",
              letterSpacing: "-0.02em",
              marginBottom: "16px",
            }}
          >
            Explore Other Competitor Breakdowns
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "12px",
            }}
          >
            {ALTERNATIVES.filter((a) => a.slug !== alt.slug).map((other) => (
              <Link
                key={other.slug}
                href={`/alternatives/${other.slug}`}
                className="card-hover-border"
                style={{
                  padding: "14px 16px",
                  background: "rgba(255, 255, 255, 0.02)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  borderRadius: "10px",
                  textDecoration: "none",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    color: "var(--accent-cyan)",
                    fontFamily: "var(--font-mono)",
                    textTransform: "uppercase",
                  }}
                >
                  vs {other.competitorName}
                </span>
                <span
                  style={{
                    fontSize: "0.88rem",
                    color: "#ffffff",
                    fontWeight: 600,
                    lineHeight: 1.3,
                  }}
                >
                  {other.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
