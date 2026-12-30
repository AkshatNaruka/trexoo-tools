import { Metadata } from "next";
import Link from "next/link";
import { SaasCatalogClient } from "@/components/SaasCatalogClient";
import { SAAS_PRODUCTS } from "@/lib/saas-products";
import {
  Globe,
  Sparkles,
  Rocket,
  CheckCircle2,
  Calendar,
  Mail,
  ArrowRight,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Web Apps & Cloud SaaS Platforms | Trexoo",
  description:
    "Explore production SaaS platforms, startup discovery engines, career intelligence tools, and developer utilities. Featuring SaasUji, SkillUply, StealTheSpot, Timertia, and more.",
  alternates: {
    canonical: "https://mac.everytools.top/web",
  },
  openGraph: {
    title: "Web Apps & Cloud SaaS Platforms | Trexoo",
    description:
      "Production-ready SaaS products, indie discovery platforms, and modern web tools created by Akshat Naruka.",
    url: "https://mac.everytools.top/web",
    siteName: "Trexoo",
    type: "website",
    images: ["/images/og/home.jpg"],
  },
};

export default function WebAppsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Web Apps & Cloud SaaS Platforms",
    "description":
      "Production-ready SaaS platforms, startup discovery engines, career intelligence tools, and developer utilities.",
    "url": "https://mac.everytools.top/web",
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": SAAS_PRODUCTS.map((p, idx) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "name": p.name,
        "url": p.url,
        "description": p.description,
      })),
    },
  };

  return (
    <div style={{ position: "relative" }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* 1. HERO SECTION */}
      <section
        style={{
          paddingTop: "90px",
          paddingBottom: "50px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Badge */}
          <div className="badge" style={{ marginBottom: "24px" }}>
            <Globe size={12} />
            <span>CLOUD PLATFORMS &amp; SAAS // 11+ PRODUCTION APPS</span>
          </div>

          <h1
            className="hero-title"
            style={{
              marginBottom: "20px",
              maxWidth: "960px",
            }}
          >
            WEB &amp; SAAS PRODUCTS.
            <br />
            BUILT TO SHIP AND SCALE.
          </h1>

          <p
            className="hero-subtitle"
            style={{
              marginBottom: "44px",
              maxWidth: "700px",
            }}
          >
            Production web platforms, startup discovery launchpads, career
            intelligence systems, and high-speed developer utilities. Free to explore, instant to use.
          </p>

          {/* Quick Metrics Bar */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "28px",
              marginBottom: "56px",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.82rem",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-mono)",
              }}
            >
              <Rocket size={14} color="#f59e0b" />
              <span>11+ LIVE PLATFORMS SHIPPED</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.82rem",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-mono)",
              }}
            >
              <Sparkles size={14} color="#3b82f6" />
              <span>COMMUNITY LOVED &amp; CURATED</span>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.82rem",
                color: "var(--text-secondary)",
                fontFamily: "var(--font-mono)",
              }}
            >
              <CheckCircle2 size={14} color="var(--accent-emerald)" />
              <span>INSTANT BROWSER ACCESS</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DYNAMIC SAAS CATALOG SECTION */}
      <section style={{ paddingBottom: "100px" }}>
        <div className="container">
          <SaasCatalogClient />
        </div>
      </section>

      {/* 3. PARTNERSHIP & BUILDING CTA */}
      <section
        style={{
          padding: "80px 0 120px",
          background: "linear-gradient(180deg, transparent 0%, #080a0f 100%)",
          borderTop: "1px solid rgba(255, 255, 255, 0.06)",
        }}
      >
        <div className="container" style={{ maxWidth: "800px", textAlign: "center" }}>
          <div
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "20px",
              padding: "48px 32px",
            }}
          >
            <h3
              style={{
                fontSize: "1.8rem",
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                marginBottom: "12px",
              }}
            >
              Have a SaaS idea or partnership in mind?
            </h3>
            <p
              style={{
                fontSize: "0.95rem",
                lineHeight: 1.6,
                color: "rgba(255, 255, 255, 0.65)",
                marginBottom: "32px",
                maxWidth: "540px",
                margin: "0 auto 32px",
              }}
            >
              We build, design, and ship fast products. Book a 15-minute intro chat or send a direct email to collaborate.
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <a
                href="https://cal.com/trexoo"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#ffffff",
                  color: "#000000",
                  padding: "12px 24px",
                  borderRadius: "999px",
                  fontWeight: 600,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  transition: "transform 0.15s ease",
                }}
              >
                <Calendar size={15} />
                <span>Schedule a Call</span>
              </a>

              <a
                href="mailto:narukaakshat@gmail.com"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  color: "#ffffff",
                  padding: "12px 24px",
                  borderRadius: "999px",
                  fontWeight: 500,
                  fontSize: "0.9rem",
                  textDecoration: "none",
                  transition: "background 0.15s ease",
                }}
              >
                <Mail size={15} />
                <span>narukaakshat@gmail.com</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
