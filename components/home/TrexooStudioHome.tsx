"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import "./home-studio.css";
import { STUDIO_CATEGORIES, STUDIO_TOOLS } from "./studio-data";
import { StudioToolCard } from "./StudioToolCard";

export function TrexooStudioHome() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All 13");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [bentoToggle, setBentoToggle] = useState<boolean>(true);



  const filteredTools = useMemo(() => {
    return STUDIO_TOOLS.filter((tool) => {
      const matchesCat =
        selectedCategory === "All 13" || tool.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        tool.name.toLowerCase().includes(q) ||
        tool.shortHook.toLowerCase().includes(q) ||
        tool.category.toLowerCase().includes(q) ||
        tool.slug.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="tx-root" data-theme="light">
      {/* FLOATING TOP CENTER PILL NAV */}
      <nav className="tx-nav" aria-label="Trexoo Studio Navigation">
        <Link href="/" className="tx-brand">
          <span className="tx-brand-glyph"><img src="/trexoo-mark-black.svg" alt="" width={14} height={14} /></span>
          <span>Trexoo</span>
        </Link>

        <Link href="/products" className="tx-nav-cta">
          Catalog →
        </Link>
      </nav>

      {/* 1. HERO + INTERACTIVE MACOS STUDIO DESKTOP STAGE */}
      <section className="tx-hero" id="interactive-os">
        <div className="tx-hero-head">
          <div className="tx-eyebrow">
            <span className="tx-eyebrow-dot" />
            <span>13 Native macOS Apps · $2.99 – $14.99 Once</span>
          </div>

          <h1 className="tx-h1">
            Small, sharp tools.{" "}
            <span className="tx-serif" style={{ fontWeight: 400 }}>
              Owned forever.
            </span>
          </h1>

          <p className="tx-hero-sub" style={{ maxWidth: "520px", marginBottom: "28px" }}>
            13 native Swift utilities for macOS. Pay once. Zero subscriptions.
          </p>

          <div className="tx-hero-actions">
            <Link href="/products" className="tx-btn-primary">
              <span>Open Full Catalog (13)</span>
              <span>→</span>
            </Link>
          </div>
        </div>

      </section>

      {/* 2. DARK STATEMENT INTERLUDE */}
      <section className="tx-statement">
        <div className="tx-wrap">
          <p className="tx-statement-text">
            A utility shouldn’t charge rent.{" "}
            <span className="tx-statement-dim">Thirteen native </span>
            <span className="tx-serif" style={{ fontWeight: 400, color: "#fff" }}>
              instruments
            </span>
            .
          </p>
        </div>
      </section>

      {/* 3. VISUAL 13-TOOL CATALOG GRID */}
      <section className="tx-section" id="catalog">
        <div className="tx-wrap">
          <div className="tx-sec-head">
            <div>
              <div className="tx-sec-eyebrow">13 Standalone Apps</div>
              <h2 className="tx-h2">
                Pick one.{" "}
                <span className="tx-serif" style={{ fontWeight: 400 }}>
                  Own it for life.
                </span>
              </h2>
            </div>

            <Link
              href="/products"
              style={{
                fontSize: "13.5px",
                fontWeight: 700,
                color: "var(--ink)",
                textDecoration: "none",
              }}
            >
              View Dedicated Catalog Page →
            </Link>
          </div>

          {/* Filter Pills + Live Search */}
          <div className="tx-filter-bar">
            <div className="tx-filter-pills">
              {STUDIO_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`tx-filter-pill ${selectedCategory === cat ? "is-active" : ""}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter 13 tools..."
              className="tx-search-input"
              aria-label="Filter standalone tools"
            />
          </div>

          {/* 13 Visual Cards Grid */}
          <div className="tx-catalog-grid">
            {filteredTools.map((tool) => (
              <StudioToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. CONCISE VISUAL CRAFT BENTO */}
      <section className="tx-section" id="architecture">
        <div className="tx-wrap">
          <div className="tx-sec-head">
            <div>
              <div className="tx-sec-eyebrow">Native Craft</div>
              <h2 className="tx-h2">
                Pure Swift.{" "}
                <span className="tx-serif" style={{ fontWeight: 400 }}>
                  Zero bloat.
                </span>
              </h2>
            </div>
          </div>

          <div className="tx-bento-grid">
            <div className="tx-bento-card tx-bento-dark tx-col-7">
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "#38bdf8", marginBottom: "10px" }}>
                  APPLE SILICON + INTEL UNIVERSAL
                </div>
                <h3 style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.03em", margin: "0 0 8px" }}>
                  Sub-15 MB binaries. Under 50ms launch.
                </h3>
                <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.62)", margin: 0 }}>
                  Compiled directly to Metal and AppKit — zero Electron or Chromium overhead.
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", marginTop: "20px", fontFamily: "var(--mono)", fontSize: "12px" }}>
                <span style={{ padding: "6px 12px", borderRadius: "8px", background: "rgba(255,255,255,0.08)" }}>
                  M1 / M2 / M3 / M4
                </span>
                <span style={{ padding: "6px 12px", borderRadius: "8px", background: "rgba(16,185,129,0.18)", color: "#34d399" }}>
                  0.0 KB Telemetry
                </span>
              </div>
            </div>

            <div className="tx-bento-card tx-col-5">
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "var(--brand)", marginBottom: "10px" }}>
                  100% LOCAL EXECUTION
                </div>
                <h3 style={{ fontSize: "24px", fontWeight: 700, letterSpacing: "-0.03em", margin: "0 0 8px" }}>
                  Your files never leave RAM.
                </h3>
                <p style={{ fontSize: "14px", color: "var(--ink-2)", margin: 0 }}>
                  Every JSON payload, diff, and scan runs strictly on your Mac.
                </p>
              </div>

              <div
                style={{
                  marginTop: "18px",
                  padding: "12px 16px",
                  borderRadius: "14px",
                  background: "var(--surface-2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span style={{ fontWeight: 700, fontSize: "13px" }}>Offline Sandbox</span>
                <button
                  type="button"
                  onClick={() => setBentoToggle((v) => !v)}
                  style={{
                    padding: "5px 14px",
                    borderRadius: "999px",
                    border: "none",
                    background: bentoToggle ? "#10b981" : "var(--ink-3)",
                    color: "#fff",
                    fontSize: "11.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                  }}
                >
                  {bentoToggle ? "LOCKED ON" : "OFF"}
                </button>
              </div>
            </div>
          </div>

          {/* 3 Big Numbers Strip */}
          <div className="tx-spec-grid" style={{ marginTop: "20px" }}>
            <div className="tx-spec-card">
              <div className="tx-spec-num">
                $0<span>/mo</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: "15px" }}>Zero subscriptions</div>
            </div>

            <div className="tx-spec-card">
              <div className="tx-spec-num">
                13<span>apps</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: "15px" }}>Sold individually ($2.99–$14.99)</div>
            </div>

            <div className="tx-spec-card">
              <div className="tx-spec-num">
                100<span>%</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: "15px" }}>Offline native execution</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CONCISE FAQ */}
      <section className="tx-section" id="faq">
        <div className="tx-wrap">
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <h2 className="tx-h2">
              Quick{" "}
              <span className="tx-serif" style={{ fontWeight: 400 }}>
                answers.
              </span>
            </h2>
          </div>

          <div className="tx-faq-list">
            <details className="tx-faq-item" open>
              <summary>
                <span>Are there any subscriptions or forced bundles?</span>
                <span>+</span>
              </summary>
              <p>
                No. Every tool is sold individually for a single payment ($2.99–$14.99).
              </p>
            </details>

            <details className="tx-faq-item">
              <summary>
                <span>Does it run natively on Apple Silicon M1–M4?</span>
                <span>+</span>
              </summary>
              <p>
                Yes — Universal 2 binaries for Apple Silicon and Intel on macOS 13+.
              </p>
            </details>

            <details className="tx-faq-item">
              <summary>
                <span>How many Macs can I activate per purchase?</span>
                <span>+</span>
              </summary>
              <p>
                Up to 3 of your personal or work Macs per standalone license key.
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* 6. GIANT-WORDMARK EDITORIAL FOOTER */}
      <footer className="tx-footer">
        <div className="tx-wrap">
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
              gap: "28px",
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "10px", fontWeight: 700 }}>
                <span className="tx-brand-glyph"><img src="/trexoo-mark-black.svg" alt="" width={14} height={14} /></span>
                <span>Trexoo Studio</span>
              </div>
              <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.5)", margin: 0 }}>
                13 native macOS utilities. Pay once, own forever.
              </p>
            </div>

            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "rgba(255,255,255,0.42)", marginBottom: "10px" }}>
                SYSTEM &amp; DEV
              </div>
              <div style={{ display: "grid", gap: "7px", fontSize: "13px" }}>
                {STUDIO_TOOLS.slice(0, 7).map((t) => (
                  <Link
                    key={t.slug}
                    href={`/${t.slug}`}
                    style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none" }}
                  >
                    /{t.slug} · {t.price}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "rgba(255,255,255,0.42)", marginBottom: "10px" }}>
                MEDIA &amp; FINANCE
              </div>
              <div style={{ display: "grid", gap: "7px", fontSize: "13px" }}>
                {STUDIO_TOOLS.slice(7).map((t) => (
                  <Link
                    key={t.slug}
                    href={`/${t.slug}`}
                    style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none" }}
                  >
                    /{t.slug} · {t.price}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "rgba(255,255,255,0.42)", marginBottom: "10px" }}>
                DIRECTORY
              </div>
              <div style={{ display: "grid", gap: "7px", fontSize: "13px" }}>
                <Link href="/products" style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none" }}>
                  Full Catalog (/products)
                </Link>
                <Link href="/pricing.md" style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none" }}>
                  /pricing.md
                </Link>
                <Link href="/llms.txt" style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none" }}>
                  /llms.txt
                </Link>
              </div>
            </div>
          </div>

          <div className="tx-footer-wordmark">TREXOO</div>
        </div>
      </footer>

    </div>
  );
}
export default TrexooStudioHome;
