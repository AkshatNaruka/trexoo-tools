"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import "./home-studio.css";
import { STUDIO_CATEGORIES, STUDIO_TOOLS } from "./studio-data";
import { StudioToolCard } from "./StudioToolCard";

interface TrexooCatalogPageProps {
  initialCategorySlug?: string;
}

const SLUG_TO_CATEGORY: Record<string, string> = {
  "macos-utilities": "macOS System",
  "developer-tools": "Developer",
  "security-networking": "Developer",
  "media-design": "Media & Vector",
  calculators: "Time & Finance",
};

export function TrexooCatalogPage({ initialCategorySlug }: TrexooCatalogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(
    initialCategorySlug && SLUG_TO_CATEGORY[initialCategorySlug]
      ? SLUG_TO_CATEGORY[initialCategorySlug]
      : "All 13"
  );
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<"featured" | "low" | "high">("featured");

  const filteredTools = useMemo(() => {
    const base = STUDIO_TOOLS.filter((tool) => {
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

    if (sortBy === "low") {
      return [...base].sort((a, b) => a.priceNum - b.priceNum);
    }
    if (sortBy === "high") {
      return [...base].sort((a, b) => b.priceNum - a.priceNum);
    }
    return base;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="tx-root" data-theme="light">
      {/* FLOATING PILL NAV */}
      <nav className="tx-nav" aria-label="Trexoo Catalog Navigation">
        <Link href="/" className="tx-brand">
          <span className="tx-brand-glyph"><img src="/trexoo-mark-black.svg" alt="" width={14} height={14} /></span>
          <span>Trexoo</span>
        </Link>

        <Link href="/products" className="tx-nav-cta">
          Catalog →
        </Link>
      </nav>

      {/* MINIMAL EDITORIAL HEADER */}
      <header
        style={{
          padding: "132px 24px 36px",
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          gap: "24px",
          flexWrap: "wrap",
        }}
      >
        <div>
          <div className="tx-eyebrow" style={{ marginBottom: "16px" }}>
            <span className="tx-eyebrow-dot" />
            <span>13 Standalone macOS Apps · $2.99 – $14.99 Once</span>
          </div>
          <h1
            className="tx-h1"
            style={{
              fontSize: "clamp(42px, 6vw, 72px)",
              margin: 0,
            }}
          >
            The Catalog.{" "}
            <span className="tx-serif" style={{ fontWeight: 400 }}>
              Owned forever.
            </span>
          </h1>
        </div>

        {/* 3 Compact Pill Badges */}
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <span className="tx-card-spec-chip" style={{ padding: "8px 14px", fontSize: "12px" }}>
            ✓ Zero Subscriptions
          </span>
          <span className="tx-card-spec-chip" style={{ padding: "8px 14px", fontSize: "12px" }}>
            ✓ Zero Forced Bundles
          </span>
          <span className="tx-card-spec-chip" style={{ padding: "8px 14px", fontSize: "12px" }}>
            ✓ 100% Offline Swift
          </span>
        </div>
      </header>

      {/* FILTER + SEARCH + SORT BAR */}
      <section style={{ padding: "0 24px 96px" }}>
        <div className="tx-wrap">
          <div
            className="tx-filter-bar"
            style={{
              padding: "14px 18px",
              borderRadius: "20px",
              background: "var(--surface)",
              border: "1px solid var(--line)",
              marginBottom: "32px",
            }}
          >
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

            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as "featured" | "low" | "high")}
                aria-label="Sort tools"
                style={{
                  padding: "10px 14px",
                  borderRadius: "999px",
                  border: "1px solid var(--line-strong)",
                  background: "var(--bg)",
                  color: "var(--ink)",
                  fontSize: "12.5px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                <option value="featured">Sort: Featured</option>
                <option value="low">Price: $2.99 → $14.99</option>
                <option value="high">Price: $14.99 → $2.99</option>
              </select>

              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search 13 tools..."
                className="tx-search-input"
                style={{ width: "220px", background: "var(--bg)" }}
                aria-label="Filter standalone tools"
              />
            </div>
          </div>

          {/* VISUAL CATALOG GRID */}
          <div className="tx-catalog-grid">
            {filteredTools.map((tool) => (
              <StudioToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        </div>
      </section>

      {/* MINIMAL EDITORIAL FOOTER */}
      <footer className="tx-footer">
        <div className="tx-wrap">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: 700 }}>
              <span className="tx-brand-glyph"><img src="/trexoo-mark-black.svg" alt="" width={14} height={14} /></span>
              <span>Trexoo Studio · 13 Native macOS Utilities</span>
            </div>
            <div style={{ display: "flex", gap: "20px", fontSize: "13px" }}>
              <Link href="/" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}>
                Studio Home
              </Link>
              <Link href="/notchly" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}>
                /notchly
              </Link>
              <Link href="/portpilot" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}>
                /portpilot
              </Link>
              <Link href="/spaceex" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}>
                /spaceex
              </Link>
              <Link href="/pricing.md" style={{ color: "rgba(255,255,255,0.75)", textDecoration: "none" }}>
                /pricing.md
              </Link>
            </div>
          </div>

          <div className="tx-footer-wordmark">TREXOO</div>
        </div>
      </footer>
    </div>
  );
}
export default TrexooCatalogPage;
