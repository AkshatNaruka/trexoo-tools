"use client";

import { useState } from "react";
import Link from "next/link";
import { Product, getProductFaqs } from "@/lib/products";
import { getAlternativesForProduct } from "@/lib/alternatives";
import { CheckoutModal } from "@/components/CheckoutModal";
import { LiveToolDemos, DemoTab } from "@/components/LiveToolDemos";
import {
  ShieldCheck,
  CheckCircle2,
  Apple,
  Download,
  Terminal,
  Check,
  Copy,
  Zap,
  ArrowRight,
  ArrowLeft,
  Cpu,
  Layers,
  Lock,
  Globe,
  Radio,
  Sliders,
  FileCheck,
} from "lucide-react";

// Import all bespoke interactive hero stages
import { PortPilotHeroStage } from "./stages/PortPilotHeroStage";
import { SpaceExHeroStage } from "./stages/SpaceExHeroStage";
import { JSONLensHeroStage } from "./stages/JSONLensHeroStage";
import { HashCheckHeroStage } from "./stages/HashCheckHeroStage";
import { SubnetMateHeroStage } from "./stages/SubnetMateHeroStage";
import { ImageShrinkHeroStage } from "./stages/ImageShrinkHeroStage";
import { Images2PdfHeroStage } from "./stages/Images2PdfHeroStage";
import { QRForgeHeroStage } from "./stages/QRForgeHeroStage";
import { TextDiffHeroStage } from "./stages/TextDiffHeroStage";
import { MarginCalcHeroStage } from "./stages/MarginCalcHeroStage";
import { TimestampHeroStage } from "./stages/TimestampHeroStage";
import { DateCalcHeroStage } from "./stages/DateCalcHeroStage";

const DEMO_TAB_MAP: Record<string, DemoTab> = {
  portpilot: "port",
  spaceex: "space",
  imageshrink: "compress",
  images2pdf: "pdf",
  jsonlens: "json",
  hashcheck: "hash",
  timestamp: "time",
  subnetmate: "subnet",
  margincalc: "margin",
  qrforge: "qr",
  textdiff: "diff",
  datecalc: "date",
};

interface DedicatedToolSiteProps {
  product: Product;
}

export function DedicatedToolSite({ product }: DedicatedToolSiteProps) {
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const alternatives = getAlternativesForProduct(product.slug);
  const faqs = getProductFaqs(product);

  const handleCopyCommand = () => {
    navigator.clipboard.writeText(product.terminalCommand);
    setCopiedCommand(true);
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  const renderHeroStage = () => {
    switch (product.slug) {
      case "portpilot":
        return <PortPilotHeroStage />;
      case "spaceex":
        return <SpaceExHeroStage />;
      case "jsonlens":
        return <JSONLensHeroStage />;
      case "hashcheck":
        return <HashCheckHeroStage />;
      case "subnetmate":
        return <SubnetMateHeroStage />;
      case "imageshrink":
        return <ImageShrinkHeroStage />;
      case "images2pdf":
        return <Images2PdfHeroStage />;
      case "qrforge":
        return <QRForgeHeroStage />;
      case "textdiff":
        return <TextDiffHeroStage />;
      case "margincalc":
        return <MarginCalcHeroStage />;
      case "timestamp":
        return <TimestampHeroStage />;
      case "datecalc":
        return <DateCalcHeroStage />;
      default:
        return null;
    }
  };

  return (
    <div style={{ background: "#050508", color: "#ffffff", minHeight: "100vh" }}>
      {/* 1. DEDICATED TOOL ISLAND NAVIGATION */}
      <div
        style={{
          position: "sticky",
          top: "16px",
          zIndex: 100,
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "0 16px",
        }}
      >
        <div
          style={{
            background: "rgba(10, 10, 14, 0.85)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "9999px",
            padding: "8px 16px 8px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: "0 10px 30px -10px rgba(0, 0, 0, 0.8)",
          }}
        >
          {/* Brand & Subdomain indicator */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Link
              href="/"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "6px",
                color: "var(--text-muted)",
                fontSize: "0.78rem",
                textDecoration: "none",
              }}
            >
              <ArrowLeft size={13} />
              <span>Trexoo</span>
            </Link>

            <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>/</span>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span style={{ fontWeight: 800, fontSize: "0.95rem", color: "#ffffff", letterSpacing: "-0.01em" }}>
                {product.name}
              </span>
              <span
                style={{
                  fontSize: "0.68rem",
                  fontFamily: "var(--font-mono)",
                  background: "rgba(56, 189, 248, 0.15)",
                  color: "#38bdf8",
                  padding: "2px 8px",
                  borderRadius: "9999px",
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                }}
              >
                ${product.priceUSD.toFixed(2)} once
              </span>
            </div>
          </div>

          {/* Quick Anchor Links */}
          <div style={{ display: "flex", alignItems: "center", gap: "18px", fontSize: "0.8rem" }}>
            <a href="#interactive-stage" style={{ color: "rgba(255, 255, 255, 0.7)", textDecoration: "none" }}>
              Live Stage
            </a>
            <a href="#features" style={{ color: "rgba(255, 255, 255, 0.7)", textDecoration: "none" }}>
              Features
            </a>
            <a href="#architecture" style={{ color: "rgba(255, 255, 255, 0.7)", textDecoration: "none" }}>
              Under The Hood
            </a>
            {alternatives.length > 0 && (
              <a href="#compare" style={{ color: "rgba(255, 255, 255, 0.7)", textDecoration: "none" }}>
                Comparison
              </a>
            )}
            <a href="#pricing" style={{ color: "rgba(255, 255, 255, 0.7)", textDecoration: "none" }}>
              Pricing
            </a>
          </div>

          {/* CTA Actions */}
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <a
              href={product.downloadUrl}
              download
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 12px",
                borderRadius: "9999px",
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                color: "#ffffff",
                fontSize: "0.78rem",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              <Download size={12} />
              <span>Download Free</span>
            </a>

            <button
              onClick={() => setCheckoutOpen(true)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "6px 14px",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #38bdf8 0%, #3b82f6 100%)",
                border: "none",
                color: "#050508",
                fontSize: "0.78rem",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 0 15px rgba(56, 189, 248, 0.4)",
              }}
            >
              <span>Buy Lifetime (${product.priceUSD.toFixed(2)})</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>

      {/* 2. DEDICATED HERO SECTION */}
      <section style={{ maxWidth: "1140px", margin: "0 auto", padding: "60px 24px 40px", textAlign: "center" }}>
        {/* Badges */}
        <div style={{ display: "flex", justifyContent: "center", gap: "10px", marginBottom: "20px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 12px",
              borderRadius: "9999px",
              background: "rgba(56, 189, 248, 0.12)",
              border: "1px solid rgba(56, 189, 248, 0.3)",
              color: "#38bdf8",
              fontSize: "0.75rem",
              fontWeight: 700,
              fontFamily: "var(--font-mono)",
            }}
          >
            <Apple size={13} />
            <span>NATIVE {product.platform.toUpperCase()}</span>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 12px",
              borderRadius: "9999px",
              background: "rgba(16, 185, 129, 0.12)",
              border: "1px solid rgba(16, 185, 129, 0.3)",
              color: "var(--accent-emerald)",
              fontSize: "0.75rem",
              fontWeight: 700,
              fontFamily: "var(--font-mono)",
            }}
          >
            <ShieldCheck size={13} />
            <span>100% AIR-GAPPED & PRIVATE</span>
          </div>
        </div>

        {/* Hero Title */}
        <h1
          style={{
            fontSize: "clamp(2.5rem, 5.5vw, 4.4rem)",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            color: "#ffffff",
            maxWidth: "920px",
            margin: "0 auto 20px",
          }}
        >
          {product.name}
          <span
            style={{
              display: "block",
              fontFamily: "var(--font-serif)",
              fontStyle: "italic",
              fontWeight: 400,
              color: "rgba(255, 255, 255, 0.7)",
              fontSize: "0.65em",
              marginTop: "4px",
            }}
          >
            {product.tagline}
          </span>
        </h1>

        {/* Subhead / Problem Statement */}
        <p
          style={{
            color: "var(--text-secondary)",
            fontSize: "1.1rem",
            maxWidth: "680px",
            margin: "0 auto 36px",
            lineHeight: 1.6,
          }}
        >
          {product.description}
        </p>

        {/* Action Buttons & Terminal Command */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: "14px",
            flexWrap: "wrap",
            marginBottom: "36px",
          }}
        >
          <button
            onClick={() => setCheckoutOpen(true)}
            className="x-btn-primary"
            style={{ padding: "14px 28px", fontSize: "0.95rem" }}
          >
            <span>Get Lifetime License — ${product.priceUSD.toFixed(2)}</span>
            <ArrowRight size={16} />
          </button>

          <a
            href={product.downloadUrl}
            download
            className="x-btn-secondary"
            style={{ padding: "14px 24px", fontSize: "0.95rem" }}
          >
            <Download size={16} />
            <span>Download Free (.zip)</span>
          </a>
        </div>

        {/* Developer Terminal 1-Liner */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "rgba(255, 255, 255, 0.03)", border: "1px solid rgba(255, 255, 255, 0.1)", borderRadius: "8px", padding: "8px 16px", marginBottom: "50px" }}>
          <Terminal size={14} color="var(--accent-cyan)" />
          <code style={{ fontSize: "0.78rem", fontFamily: "var(--font-mono)", color: "rgba(255, 255, 255, 0.8)" }}>
            {product.terminalCommand}
          </code>
          <button
            onClick={handleCopyCommand}
            style={{ background: "none", border: "none", color: "rgba(255, 255, 255, 0.6)", cursor: "pointer" }}
          >
            {copiedCommand ? <Check size={13} color="var(--accent-emerald)" /> : <Copy size={13} />}
          </button>
        </div>

        {/* 3. BESPOKE INTERACTIVE HERO STAGE */}
        <div id="interactive-stage" style={{ marginTop: "10px", marginBottom: "80px" }}>
          {renderHeroStage()}
        </div>
      </section>

      {/* 4. SIX-PART BENTO FEATURE SCENE */}
      <section id="features" style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px 80px" }}>
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div className="badge badge-blue" style={{ marginBottom: "12px" }}>
            <span>NATIVE ARCHITECTURE</span>
          </div>
          <h2
            style={{
              fontSize: "clamp(2rem, 3.5vw, 2.6rem)",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              marginBottom: "10px",
            }}
          >
            Built Specifically for Modern Apple Hardware
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "1rem", maxWidth: "600px", margin: "0 auto" }}>
            {product.solutionStatement}
          </p>
        </div>

        {/* Bento Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "20px",
          }}
        >
          {product.keyFeatures.map((feat, idx) => (
            <div
              key={idx}
              className="x-card"
              style={{
                padding: "28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "10px",
                    background: "rgba(56, 189, 248, 0.1)",
                    border: "1px solid rgba(56, 189, 248, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "16px",
                    color: "var(--accent-cyan)",
                  }}
                >
                  {idx === 0 ? <Zap size={20} /> : idx === 1 ? <Cpu size={20} /> : idx === 2 ? <ShieldCheck size={20} /> : idx === 3 ? <Layers size={20} /> : idx === 4 ? <Lock size={20} /> : <FileCheck size={20} />}
                </div>
                <h3 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#ffffff", marginBottom: "8px" }}>
                  {feat.split(":")[0] || feat}
                </h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6 }}>
                  {feat.split(":")[1] || feat}
                </p>
              </div>

              <div style={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "6px", color: "var(--accent-emerald)", fontSize: "0.75rem", fontFamily: "var(--font-mono)" }}>
                <CheckCircle2 size={13} />
                <span>Verified Native Implementation</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. UNDER THE HOOD TELEMETRY */}
      <section id="architecture" style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px 80px" }}>
        <div
          className="x-card"
          style={{
            padding: "40px 32px",
            background: "linear-gradient(180deg, rgba(255, 255, 255, 0.02) 0%, rgba(255, 255, 255, 0.005) 100%), #07070a",
            border: "1px solid rgba(255, 255, 255, 0.1)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "20px", marginBottom: "32px" }}>
            <div>
              <div className="badge badge-emerald" style={{ marginBottom: "12px" }}>
                <span>ZERO ELECTRON BLOAT</span>
              </div>
              <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
                Under The Hood: {product.name} Architecture
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", maxWidth: "540px", marginTop: "6px" }}>
                Engineered in native Swift and AppKit. We never package an entire Chromium browser to run a desktop utility.
              </p>
            </div>

            <div style={{ background: "rgba(255, 255, 255, 0.03)", padding: "12px 18px", borderRadius: "10px", border: "1px solid rgba(255, 255, 255, 0.08)" }}>
              <div style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                TECH STACK
              </div>
              <div style={{ fontSize: "0.95rem", fontWeight: 700, color: "#38bdf8", marginTop: "4px" }}>
                {product.techStack}
              </div>
            </div>
          </div>

          {/* Telemetry Metrics Comparison */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "24px",
              paddingTop: "24px",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            }}
          >
            <div>
              <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                IDLE RAM USAGE
              </div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--accent-emerald)", fontFamily: "var(--font-mono)", marginTop: "4px" }}>
                &lt; 18 MB
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>
                Vs. 450 MB typical for Electron apps
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                COLD START TIME
              </div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--accent-cyan)", fontFamily: "var(--font-mono)", marginTop: "4px" }}>
                &lt; 28 ms
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>
                Instant interactive window readiness
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                OUTBOUND NETWORK CALLS
              </div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#ffffff", fontFamily: "var(--font-mono)", marginTop: "4px" }}>
                0 Requests
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>
                Completely air-gapped, zero telemetry
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                LICENSE MODEL
              </div>
              <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "#2997FF", fontFamily: "var(--font-mono)", marginTop: "4px" }}>
                Perpetual
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: "4px" }}>
                Pay once, run offline forever
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. IN-BROWSER SIMULATOR PLAYGROUND */}
      <section style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px 80px" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div className="badge badge-blue" style={{ marginBottom: "12px" }}>
            <span>TEST THE CORE ALGORITHM</span>
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
            Interactive Web Playground
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
            Test the live calculation engine directly in your browser before installing the native macOS binary.
          </p>
        </div>

        <LiveToolDemos initialTab={DEMO_TAB_MAP[product.slug] || "port"} />
      </section>

      {/* 7. COMPETITOR COMPARISON TABLE */}
      {alternatives.length > 0 && (
        <section id="compare" style={{ maxWidth: "1140px", margin: "0 auto", padding: "40px 24px 80px" }}>
          <div style={{ textAlign: "center", marginBottom: "40px" }}>
            <div className="badge badge-blue" style={{ marginBottom: "12px" }}>
              <span>HEAD-TO-HEAD</span>
            </div>
            <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
              Why Choose {product.name}?
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              How {product.name} stacks up against expensive recurring subscription bloatware.
            </p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px" }}>
            {alternatives.map((alt) => (
              <div key={alt.slug} className="x-card" style={{ padding: "28px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", paddingBottom: "12px", borderBottom: "1px solid rgba(255, 255, 255, 0.08)" }}>
                  <div>
                    <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>ALTERNATIVE</div>
                    <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#ffffff" }}>vs. {alt.competitorName}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "0.72rem", color: "#ef4444", fontFamily: "var(--font-mono)" }}>THEIR COST</div>
                    <div style={{ fontSize: "0.95rem", color: "#f87171", fontWeight: 600 }}>{alt.pricingComparison.competitorPrice}</div>
                  </div>
                </div>

                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "20px" }}>
                  {alt.summary}
                </p>

                <div style={{ marginBottom: "20px" }}>
                  <div style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "var(--accent-emerald)", marginBottom: "10px" }}>
                    THE TREXOO ADVANTAGE:
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {alt.comparisons.filter((c) => c.isTrexooAdvantage).slice(0, 3).map((comp, idx) => (
                      <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "0.82rem", color: "#ffffff" }}>
                        <CheckCircle2 size={14} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: "2px" }} />
                        <span><strong>{comp.feature}:</strong> {comp.trexooTool}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link href={`/compare/${alt.slug}`} className="x-btn-secondary" style={{ width: "100%", justifyContent: "center", fontSize: "0.82rem" }}>
                  Read In-Depth Comparison
                </Link>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 8. BESPOKE LIFETIME PRICING CARD */}
      <section id="pricing" style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 24px 80px" }}>
        <div
          className="x-card"
          style={{
            padding: "48px 36px",
            textAlign: "center",
            background: "radial-gradient(ellipse at top, rgba(56, 189, 248, 0.15), transparent 70%), #050508",
            border: "1px solid rgba(56, 189, 248, 0.25)",
            boxShadow: "0 25px 60px -15px rgba(0, 0, 0, 0.9)",
          }}
        >
          <div className="badge badge-blue" style={{ marginBottom: "16px" }}>
            <span>ONE-TIME PURCHASE</span>
          </div>

          <h2 style={{ fontSize: "clamp(2.2rem, 4vw, 3rem)", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em", marginBottom: "8px" }}>
            Get Lifetime Access to {product.name}
          </h2>

          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "center", gap: "6px", margin: "20px 0" }}>
            <span style={{ fontSize: "3.5rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em" }}>
              ${product.priceUSD.toFixed(2)}
            </span>
            <span style={{ color: "var(--text-muted)", fontSize: "1rem" }}>/ one-time payment</span>
          </div>

          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", maxWidth: "480px", margin: "0 auto 32px", lineHeight: 1.6 }}>
            No subscriptions. No recurring charges. Includes unlimited lifetime updates and offline license verification.
          </p>

          <div style={{ maxWidth: "420px", margin: "0 auto 36px", textAlign: "left", display: "flex", flexDirection: "column", gap: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.88rem", color: "#ffffff" }}>
              <CheckCircle2 size={16} color="var(--accent-emerald)" />
              <span>Full native Apple Silicon & Intel macOS Universal binary</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.88rem", color: "#ffffff" }}>
              <CheckCircle2 size={16} color="var(--accent-emerald)" />
              <span>Instant digital license key issued via Dodo Payments</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.88rem", color: "#ffffff" }}>
              <CheckCircle2 size={16} color="var(--accent-emerald)" />
              <span>100% offline license validation (zero phone-home DRM)</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontSize: "0.88rem", color: "#ffffff" }}>
              <CheckCircle2 size={16} color="var(--accent-emerald)" />
              <span>14-day 100% money-back guarantee, no questions asked</span>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: "16px", flexWrap: "wrap" }}>
            <button
              onClick={() => setCheckoutOpen(true)}
              className="x-btn-primary"
              style={{ padding: "16px 36px", fontSize: "1rem", fontWeight: 700 }}
            >
              <span>Buy Lifetime License (${product.priceUSD.toFixed(2)})</span>
              <ArrowRight size={16} />
            </button>

            <a
              href={product.downloadUrl}
              download
              className="x-btn-secondary"
              style={{ padding: "16px 24px", fontSize: "0.95rem" }}
            >
              <Download size={16} />
              <span>Download Free (.zip)</span>
            </a>
          </div>
        </div>
      </section>

      {/* 9. FAQ ACCORDION */}
      <section id="faq" style={{ maxWidth: "800px", margin: "0 auto", padding: "40px 24px 100px" }}>
        <div style={{ textAlign: "center", marginBottom: "36px" }}>
          <div className="badge" style={{ marginBottom: "12px" }}>
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </div>
          <h2 style={{ fontSize: "2rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.03em" }}>
            Got Questions? We Have Answers.
          </h2>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="x-card"
              onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
              style={{
                padding: "20px 24px",
                cursor: "pointer",
                transition: "background 0.2s ease",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <h4 style={{ fontSize: "0.95rem", fontWeight: 700, color: "#ffffff", margin: 0 }}>
                  {faq.question}
                </h4>
                <span style={{ color: "var(--accent-cyan)", fontSize: "1.2rem", fontWeight: 400 }}>
                  {activeFaq === idx ? "−" : "+"}
                </span>
              </div>
              {activeFaq === idx && (
                <p style={{ color: "var(--text-secondary)", fontSize: "0.88rem", lineHeight: 1.6, marginTop: "12px", margin: 0 }}>
                  {faq.answer}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Checkout Modal */}
      <CheckoutModal
        product={product}
        isOpen={isCheckoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
