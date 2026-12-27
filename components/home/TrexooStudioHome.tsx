"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import "./home-studio.css";
import { STUDIO_CATEGORIES, STUDIO_TOOLS, StudioTool } from "./studio-data";
import { StudioToolCard } from "./StudioToolCard";

export function TrexooStudioHome() {
  const [activeSlug, setActiveSlug] = useState<string>("notchly");
  const [selectedCategory, setSelectedCategory] = useState<string>("All 13");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [bentoToggle, setBentoToggle] = useState<boolean>(true);

  // Interactive mini-states inside the macOS Desktop Stage
  const [notchTab, setNotchTab] = useState<"media" | "shelf" | "timer">("media");
  const [killedPorts, setKilledPorts] = useState<number[]>([]);
  const [purgedCache, setPurgedCache] = useState<boolean>(false);

  const activeTool = useMemo(
    () => STUDIO_TOOLS.find((t) => t.slug === activeSlug) ?? STUDIO_TOOLS[0],
    [activeSlug]
  );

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

  const renderInteractiveStagePreview = (tool: StudioTool) => {
    switch (tool.slug) {
      case "notchly":
        return (
          <div style={{ padding: "18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", flexWrap: "wrap", gap: "8px" }}>
              <div style={{ display: "flex", gap: "6px" }}>
                {(["media", "shelf", "timer"] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setNotchTab(tab)}
                    style={{
                      padding: "5px 12px",
                      borderRadius: "999px",
                      border: "1px solid rgba(255,255,255,0.14)",
                      background: notchTab === tab ? tool.accent : "rgba(255,255,255,0.05)",
                      color: "#fff",
                      fontSize: "11.5px",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {tab === "media" ? "Now Playing" : tab === "shelf" ? "AirDrop Shelf" : "Focus Timer"}
                  </button>
                ))}
              </div>
              <span style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "#38bdf8" }}>
                120Hz ProMotion
              </span>
            </div>

            <div
              style={{
                padding: "20px",
                borderRadius: "16px",
                background: "#050507",
                border: "1px solid rgba(255,255,255,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              {notchTab === "media" && (
                <>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div
                      style={{
                        width: "44px",
                        height: "44px",
                        borderRadius: "11px",
                        background: "linear-gradient(135deg, #0071e3, #6366f1)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "18px",
                      }}
                    >
                      ♫
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: "14.5px" }}>Veridis Quo — Daft Punk</div>
                      <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.5)" }}>
                        Lossless 24-bit / 96kHz
                      </div>
                    </div>
                  </div>
                  <span style={{ padding: "5px 11px", borderRadius: "999px", background: "rgba(56,189,248,0.15)", color: "#38bdf8", fontFamily: "var(--mono)", fontSize: "11.5px" }}>
                    ❚❚ 02:14
                  </span>
                </>
              )}
              {notchTab === "shelf" && (
                <>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: "14.5px" }}>3 Files Pinned in Notch</div>
                    <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.5)", fontFamily: "var(--mono)" }}>
                      Hero.png · Deck.pdf · Config.json
                    </div>
                  </div>
                  <span style={{ padding: "6px 12px", borderRadius: "8px", background: "rgba(0,113,227,0.22)", color: "#60a5fa", fontSize: "11.5px", fontWeight: 600 }}>
                    AirDrop ↗
                  </span>
                </>
              )}
              {notchTab === "timer" && (
                <>
                  <div style={{ fontWeight: 700, fontSize: "14.5px" }}>Deep Work Sprint</div>
                  <div style={{ fontFamily: "var(--mono)", fontSize: "22px", fontWeight: 700, color: "#10b981" }}>
                    21:48
                  </div>
                </>
              )}
            </div>
          </div>
        );

      case "portpilot":
        return (
          <div style={{ padding: "16px 18px", display: "grid", gap: "8px" }}>
            {[
              { port: 3000, proc: "next-server", pid: 48210 },
              { port: 5432, proc: "postgres", pid: 12094 },
              { port: 8080, proc: "docker-proxy", pid: 61902 },
            ].map((row) => {
              const dead = killedPorts.includes(row.port);
              return (
                <div
                  key={row.port}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    background: dead ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    opacity: dead ? 0.45 : 1,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <span style={{ fontFamily: "var(--mono)", fontWeight: 700, color: dead ? "#71717a" : "#10b981" }}>
                      :{row.port}
                    </span>
                    <span style={{ fontSize: "13px", fontWeight: 600 }}>{row.proc}</span>
                    <span style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "rgba(255,255,255,0.45)" }}>
                      PID {row.pid}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setKilledPorts((prev) =>
                        prev.includes(row.port) ? prev.filter((p) => p !== row.port) : [...prev, row.port]
                      )
                    }
                    style={{
                      padding: "4px 11px",
                      borderRadius: "7px",
                      border: "1px solid rgba(244,63,94,0.35)",
                      background: dead ? "rgba(255,255,255,0.08)" : "rgba(244,63,94,0.16)",
                      color: dead ? "#fff" : "#fda4af",
                      fontSize: "11px",
                      fontFamily: "var(--mono)",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {dead ? "Respawn" : "Kill"}
                  </button>
                </div>
              );
            })}
          </div>
        );

      case "spaceex":
        return (
          <div style={{ padding: "18px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "10px" }}>
              <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)" }}>
                Developer Cache Radar
              </span>
              <span style={{ fontFamily: "var(--mono)", fontSize: "19px", fontWeight: 700, color: purgedCache ? "#10b981" : "#f97316" }}>
                {purgedCache ? "131.1 GB Freed" : "131.1 GB Found"}
              </span>
            </div>
            <div style={{ display: "flex", height: "14px", borderRadius: "8px", overflow: "hidden", gap: "3px", marginBottom: "14px", background: "rgba(255,255,255,0.06)" }}>
              <div style={{ width: purgedCache ? "8%" : "48%", background: "#f97316", transition: "width 0.3s ease" }} />
              <div style={{ width: purgedCache ? "5%" : "34%", background: "#8b5cf6", transition: "width 0.3s ease" }} />
              <div style={{ width: purgedCache ? "4%" : "18%", background: "#10b981", transition: "width 0.3s ease" }} />
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
              <span style={{ fontFamily: "var(--mono)", fontSize: "11.5px", color: "rgba(255,255,255,0.6)" }}>
                DerivedData · Docker.raw · node_modules
              </span>
              <button
                type="button"
                onClick={() => setPurgedCache((v) => !v)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "8px",
                  border: "none",
                  background: purgedCache ? "rgba(255,255,255,0.12)" : "#f97316",
                  color: "#fff",
                  fontSize: "12px",
                  fontWeight: 650,
                  cursor: "pointer",
                }}
              >
                {purgedCache ? "Reset" : "Purge 131 GB"}
              </button>
            </div>
          </div>
        );

      default:
        return (
          <div style={{ padding: "18px" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "16px",
                flexWrap: "wrap",
                padding: "18px",
                borderRadius: "14px",
                background: "rgba(0,0,0,0.34)",
                border: "1px solid rgba(255,255,255,0.08)",
              }}
            >
              <div>
                <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: tool.accent, marginBottom: "4px" }}>
                  {tool.previewMeta.framework.toUpperCase()} · {tool.previewMeta.visualMetric}
                </div>
                <div style={{ fontSize: "16px", fontWeight: 700, marginBottom: "4px" }}>
                  {tool.headline}
                </div>
                <div style={{ fontFamily: "var(--mono)", fontSize: "12px", color: "rgba(255,255,255,0.65)" }}>
                  {tool.previewMeta.visualBadge}
                </div>
              </div>

              <div style={{ display: "flex", gap: "8px" }}>
                {tool.specs.map((s) => (
                  <span
                    key={s}
                    style={{
                      padding: "6px 11px",
                      borderRadius: "8px",
                      background: "rgba(255,255,255,0.06)",
                      fontFamily: "var(--mono)",
                      fontSize: "11px",
                    }}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="tx-root" data-theme="light">
      {/* FLOATING TOP CENTER PILL NAV */}
      <nav className="tx-nav" aria-label="Trexoo Studio Navigation">
        <Link href="/" className="tx-brand">
          <span className="tx-brand-glyph">▲</span>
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

          <p className="tx-hero-sub" style={{ maxWidth: "520px", marginBottom: "12px" }}>
            13 native Swift utilities for macOS. Pay once. Zero subscriptions.
          </p>

          <p
            className="tx-hero-sub"
            style={{
              maxWidth: "520px",
              marginBottom: "28px",
              fontFamily: "var(--mono)",
              fontSize: "12px",
              letterSpacing: "0.02em",
              color: "var(--ink-2)",
            }}
          >
            Native Swift · 100% offline · Up to 3 Mac activations per license
          </p>

          <div className="tx-hero-actions">
            <Link href="/products" className="tx-btn-primary">
              <span>Open Full Catalog (13)</span>
              <span>→</span>
            </Link>
          </div>
        </div>

        {/* LIVE INTERACTIVE MACOS STUDIO DESKTOP STAGE */}
        <div className="tx-stage-outer">
          <div className="tx-macos-frame">
            <div
              className="tx-macos-screen"
              style={{ ["--active-glow" as string]: activeTool.glow }}
            >
              {/* macOS Menu Bar + Hardware Notch */}
              <div className="tx-menubar">
                <div className="tx-menubar-left">
                  <span style={{ fontWeight: 700 }}></span>
                  <span style={{ fontWeight: 700, color: "#fff" }}>{activeTool.name}</span>
                  <span style={{ opacity: 0.6 }}>File</span>
                  <span style={{ opacity: 0.6 }}>Window</span>
                </div>

                <div className="tx-hardware-notch">
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: activeTool.accent,
                    }}
                  />
                  <span>/{activeTool.slug}</span>
                </div>

                <div className="tx-menubar-right" style={{ fontFamily: "var(--mono)", fontSize: "11px" }}>
                  <span style={{ color: "#10b981" }}>● OFFLINE</span>
                  <span>{activeTool.previewMeta.memory}</span>
                  <span>{activeTool.price}</span>
                </div>
              </div>

              {/* Desktop Body: Left 13-Tool Switcher + Main Active App Window */}
              <div className="tx-desktop-body">
                <aside className="tx-sidebar" aria-label="13 Standalone Tools Switcher">
                  <div className="tx-sidebar-label">13 Apps</div>
                  {STUDIO_TOOLS.map((tool) => {
                    const active = tool.slug === activeTool.slug;
                    return (
                      <button
                        key={tool.slug}
                        type="button"
                        onClick={() => setActiveSlug(tool.slug)}
                        className={`tx-tool-tab ${active ? "is-active" : ""}`}
                      >
                        <span className="tx-tool-tab-left">
                          <span
                            className="tx-tool-tab-glyph"
                            style={{
                              background: active ? tool.accent : "rgba(255,255,255,0.08)",
                              color: "#fff",
                            }}
                          >
                            {tool.glyph}
                          </span>
                          <span>{tool.name}</span>
                        </span>
                        <span className="tx-tool-tab-price">{tool.price}</span>
                      </button>
                    );
                  })}
                </aside>

                <div className="tx-stage-main">
                  <div className="tx-app-window">
                    <div className="tx-app-titlebar">
                      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                        <div className="tx-lights">
                          <span />
                          <span />
                          <span />
                        </div>
                        <span style={{ fontWeight: 700, fontSize: "13px" }}>
                          {activeTool.previewMeta.processName}
                        </span>
                        <span
                          style={{
                            padding: "2px 8px",
                            borderRadius: "999px",
                            background: "rgba(255,255,255,0.07)",
                            fontFamily: "var(--mono)",
                            fontSize: "10.5px",
                            color: "rgba(255,255,255,0.7)",
                          }}
                        >
                          {activeTool.category}
                        </span>
                      </div>
                      <div style={{ fontFamily: "var(--mono)", fontSize: "11px", color: "rgba(255,255,255,0.55)" }}>
                        {activeTool.previewMeta.shortcut}
                      </div>
                    </div>

                    {renderInteractiveStagePreview(activeTool)}
                  </div>

                  {/* Compact Bottom Action Bar inside Stage */}
                  <div className="tx-app-footerbar">
                    <div>
                      <div style={{ fontSize: "11.5px", color: "rgba(255,255,255,0.48)", fontFamily: "var(--mono)" }}>
                        mac.everytools.top/{activeTool.slug}
                      </div>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#fff" }}>
                        {activeTool.shortHook}
                      </div>
                    </div>

                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      <Link
                        href={`/checkout?product=${activeTool.slug}`}
                        style={{
                          padding: "9px 16px",
                          borderRadius: "999px",
                          background: "rgba(255,255,255,0.14)",
                          border: "1px solid rgba(255,255,255,0.22)",
                          color: "#fff",
                          fontSize: "12.5px",
                          fontWeight: 650,
                          textDecoration: "none",
                        }}
                      >
                        Buy {activeTool.price}
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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
                <span className="tx-brand-glyph">▲</span>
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
                <a
                  href="mailto:narukaakshat@gmail.com"
                  style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none" }}
                >
                  Support
                </a>
                <Link href="/#faq" style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none" }}>
                  Refund policy (30-day)
                </Link>
                <Link href="/content" style={{ color: "rgba(255,255,255,0.78)", textDecoration: "none" }}>
                  Legal &amp; policies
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
