"use client";

import { useState } from "react";
import Link from "next/link";
import { Product, PRODUCTS, getProductFaqs } from "@/lib/products";
import { getAlternativesForProduct } from "@/lib/alternatives";
import { CATEGORIES } from "@/lib/categories";
import { CheckoutModal } from "@/components/CheckoutModal";
import { LiveToolDemos, DemoTab } from "@/components/LiveToolDemos";
import {
  ArrowLeft,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  Apple,
  Download,
  Terminal,
  Check,
  Copy,
  Lock,
  Zap,
  Globe,
} from "lucide-react";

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

interface ProductLandingClientProps {
  product: Product;
}

export default function ProductLandingClient({ product }: ProductLandingClientProps) {
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);

  const alternatives = getAlternativesForProduct(product.slug);
  const faqs = getProductFaqs(product);
  const matchedCategory = CATEGORIES.find(
    (c) =>
      c.name.toLowerCase() === product.category.toLowerCase() ||
      c.productSlugs.includes(product.slug)
  );

  return (
    <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px 120px" }}>
      {/* 0. SUBDOMAIN BREADCRUMB HEADER */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "32px",
          paddingBottom: "16px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "0.85rem" }}>
          <Link
            href="/products"
            style={{
              color: "var(--text-muted)",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
          >
            <ArrowLeft size={14} />
            <span>All Products</span>
          </Link>
          <span style={{ color: "rgba(255, 255, 255, 0.2)" }}>/</span>
          <span style={{ color: "#ffffff", fontWeight: 600 }}>{product.name}</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <span
            style={{
              fontSize: "0.75rem",
              fontFamily: "var(--font-mono)",
              color: "var(--accent-cyan)",
              background: "rgba(6, 182, 212, 0.1)",
              border: "1px solid rgba(6, 182, 212, 0.2)",
              padding: "4px 10px",
              borderRadius: "6px",
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
            }}
          >
            <Globe size={11} />
            mac.everytools.top/{product.slug}
          </span>
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--accent-emerald)",
              fontFamily: "var(--font-mono)",
              background: "rgba(16, 185, 129, 0.1)",
              border: "1px solid rgba(16, 185, 129, 0.2)",
              padding: "4px 8px",
              borderRadius: "6px",
            }}
          >
            ONE-TIME PURCHASE
          </span>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <div style={{ marginBottom: "64px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "48px",
            alignItems: "center",
            marginBottom: "48px",
          }}
        >
          {/* Left Column: Product Info & Buy */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                marginBottom: "16px",
                flexWrap: "wrap",
              }}
            >
              <span
                style={{
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--accent-cyan)",
                  background: "rgba(6, 182, 212, 0.1)",
                  border: "1px solid rgba(6, 182, 212, 0.2)",
                  padding: "4px 8px",
                  borderRadius: "6px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <Globe size={11} />
                mac.everytools.top/{product.slug}
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-mono)",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                <Apple size={13} />
                {product.platform.toUpperCase()}
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                // {product.heroBadge.toUpperCase()}
              </span>
            </div>

            <h1
              style={{
                fontSize: "clamp(2.4rem, 4.5vw, 3.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.04em",
                lineHeight: 1.1,
                marginBottom: "16px",
                color: "#ffffff",
              }}
            >
              {product.name}
            </h1>

            <p
              style={{
                fontSize: "1.15rem",
                color: "var(--text-muted)",
                lineHeight: 1.6,
                marginBottom: "28px",
              }}
            >
              {product.tagline}
            </p>

            {/* Pricing Box */}
            <div
              className="x-card"
              style={{
                padding: "24px",
                marginBottom: "24px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "20px",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                  <span
                    style={{
                      fontSize: "2.2rem",
                      fontWeight: 800,
                      fontFamily: "var(--font-mono)",
                      color: "#ffffff",
                    }}
                  >
                    ${product.priceUSD.toFixed(2)}
                  </span>
                  <span
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    ONE-TIME PAYMENT
                  </span>
                </div>
                <div
                  style={{
                    fontSize: "0.75rem",
                    color: "var(--accent-emerald)",
                    fontFamily: "var(--font-mono)",
                    marginTop: "4px",
                  }}
                >
                  ✓ STANDALONE ONE-TIME PURCHASE • ZERO BUNDLES • DODO PAYMENTS
                </div>
              </div>

              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <a
                  href={product.downloadUrl}
                  download
                  className="x-btn-secondary"
                  style={{ padding: "12px 18px", fontSize: "0.85rem" }}
                >
                  <Download size={14} />
                  <span>Download Free (.zip)</span>
                </a>

                <button
                  onClick={() => setCheckoutOpen(true)}
                  className="x-btn-primary"
                  style={{ padding: "12px 24px", fontSize: "0.85rem" }}
                >
                  <span>Buy Lifetime Access</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            {/* Guarantees */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "16px",
                fontSize: "0.75rem",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                marginBottom: "20px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Lock size={12} color="var(--accent-emerald)" />
                <span>100% PRIVATE &amp; OFFLINE</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Zap size={12} />
                <span>INSTANT ACTIVATION</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <ShieldCheck size={12} color="var(--accent-emerald)" />
                <span>VERIFIED SAFE FOR MAC</span>
              </div>
            </div>

            {/* Install & License Steps */}
            <div
              style={{
                padding: "16px",
                background: "#080808",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "8px",
                marginBottom: "12px",
              }}
            >
              <div
                style={{
                  fontSize: "0.72rem",
                  fontFamily: "var(--font-mono)",
                  color: "#ffffff",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  marginBottom: "10px",
                }}
              >
                INSTALL IN 30 SECONDS
              </div>
              <ol
                style={{
                  fontSize: "0.8rem",
                  color: "var(--text-secondary)",
                  lineHeight: 1.8,
                  margin: 0,
                  paddingLeft: "18px",
                }}
              >
                <li>Unzip the download and drag {product.name}.app into Applications.</li>
                <li>
                  First launch only — clear Apple&apos;s quarantine flag:
                  <code
                    style={{
                      display: "block",
                      marginTop: "6px",
                      padding: "8px 10px",
                      background: "#000000",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      borderRadius: "6px",
                      fontFamily: "var(--font-mono)",
                      fontSize: "0.72rem",
                      color: "#7dd3fc",
                      overflowX: "auto",
                      whiteSpace: "nowrap",
                    }}
                  >
                    sudo xattr -r -d com.apple.quarantine /Applications/{product.name}.app
                  </code>
                </li>
                <li>Open the app — it runs fully unlocked, 100% offline.</li>
                <li>After purchase, enter your key in the in-app License tab.</li>
              </ol>
            </div>

            {/* Optional Terminal Install */}
            <div
              style={{
                padding: "12px 16px",
                background: "#080808",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "8px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: "6px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.72rem",
                    color: "var(--text-muted)",
                  }}
                >
                  <Terminal size={12} color="var(--accent-emerald)" />
                  <span>Developer 1-Line Install (Optional):</span>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(product.terminalCommand);
                    setCopiedCommand(true);
                    setTimeout(() => setCopiedCommand(false), 2000);
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    color: copiedCommand ? "var(--accent-emerald)" : "var(--text-muted)",
                    fontSize: "0.72rem",
                    fontFamily: "var(--font-mono)",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {copiedCommand ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedCommand ? "COPIED" : "COPY"}</span>
                </button>
              </div>
              <pre
                style={{
                  margin: 0,
                  color: "#93c5fd",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.78rem",
                  overflowX: "auto",
                }}
              >
                {product.terminalCommand}
              </pre>
            </div>
          </div>

          {/* Right Column: Problem vs Solution */}
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            <div
              className="x-card"
              style={{
                padding: "24px",
                borderLeft: "2px solid #ef4444",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "#ef4444",
                  fontWeight: 600,
                  marginBottom: "8px",
                  fontSize: "0.78rem",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.04em",
                }}
              >
                <AlertCircle size={14} />
                <span>THE PAIN POINT</span>
              </div>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.92rem",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {product.problemStatement}
              </p>
            </div>

            <div
              className="x-card"
              style={{
                padding: "24px",
                borderLeft: "2px solid var(--accent-emerald)",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  color: "var(--accent-emerald)",
                  fontWeight: 600,
                  marginBottom: "8px",
                  fontSize: "0.78rem",
                  fontFamily: "var(--font-mono)",
                  letterSpacing: "0.04em",
                }}
              >
                <CheckCircle2 size={14} />
                <span>THE NATIVE SOLUTION</span>
              </div>
              <p
                style={{
                  color: "var(--text-secondary)",
                  fontSize: "0.92rem",
                  lineHeight: 1.6,
                  margin: 0,
                }}
              >
                {product.solutionStatement}
              </p>
            </div>
          </div>
        </div>

        {/* 1.5 HARDWARE DISPLAY SHOWCASE */}
        {product.image && (
          <div style={{ marginBottom: "80px" }}>
            <div
              style={{
                position: "relative",
                maxWidth: "960px",
                margin: "0 auto",
                width: "100%",
              }}
            >
              {/* Apple Hardware MacBook Pro Enclosure */}
              <div
                style={{
                  background: "#080809",
                  borderRadius: "22px 22px 6px 6px",
                  border: "1px solid rgba(255, 255, 255, 0.16)",
                  padding: "10px 10px 0 10px",
                  boxShadow:
                    "0 32px 80px -20px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(255, 255, 255, 0.06)",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Hardware Notch Bezel Bar */}
                <div
                  style={{
                    position: "relative",
                    background: "#000000",
                    borderRadius: "14px 14px 0 0",
                    overflow: "hidden",
                  }}
                >
                  {/* Top Center Camera Notch */}
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "140px",
                      height: "20px",
                      background: "#000000",
                      borderRadius: "0 0 10px 10px",
                      zIndex: 10,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        width: "5px",
                        height: "5px",
                        borderRadius: "50%",
                        background: "radial-gradient(circle, #38bdf8 0%, #050508 80%)",
                        boxShadow: "0 0 2px rgba(56, 189, 248, 0.6)",
                      }}
                    />
                  </div>

                  {/* macOS Menubar Simulation */}
                  <div
                    style={{
                      height: "26px",
                      background: "rgba(10, 10, 12, 0.95)",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "0 14px",
                      fontSize: "10.5px",
                      color: "rgba(255, 255, 255, 0.65)",
                      fontWeight: 500,
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      <span style={{ color: "#ffffff", fontWeight: 700 }}></span>
                      <span style={{ color: "#ffffff", fontWeight: 600 }}>{product.name}</span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "var(--font-mono)" }}>
                      <span style={{ color: "var(--accent-emerald)" }}>● 100% Offline Native</span>
                      <span>macOS & iOS</span>
                    </div>
                  </div>

                  {/* Screen Content */}
                  <div
                    style={{
                      position: "relative",
                      aspectRatio: "16 / 9",
                      width: "100%",
                      background: "#050506",
                      overflow: "hidden",
                    }}
                  >
                    <img
                      src={product.image}
                      alt={`${product.name} interface on macOS`}
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                    {/* Glass specular glare overlay */}
                    <div
                      style={{
                        position: "absolute",
                        inset: 0,
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, transparent 40%, rgba(255,255,255,0.02) 100%)",
                        pointerEvents: "none",
                      }}
                    />
                  </div>
                </div>

                {/* Bottom Unibody Deck Lip & Center Thumb Notch */}
                <div
                  style={{
                    height: "14px",
                    background: "linear-gradient(180deg, #1c1c20 0%, #101013 100%)",
                    borderTop: "1px solid rgba(255, 255, 255, 0.12)",
                    position: "relative",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "80px",
                      height: "4px",
                      background: "#08080a",
                      borderRadius: "0 0 4px 4px",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      borderTop: "none",
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 1.8. IN-BROWSER INTERACTIVE SIMULATOR */}
        {DEMO_TAB_MAP[product.slug] && (
          <div style={{ marginBottom: "80px" }}>
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <div className="badge badge-blue" style={{ marginBottom: "10px" }}>
                <span>LIVE CLIENT-SIDE SIMULATOR</span>
              </div>
              <h2
                style={{
                  fontSize: "clamp(1.8rem, 3.2vw, 2.4rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#ffffff",
                  marginBottom: "8px",
                }}
              >
                Test {product.name} Live in Your Browser
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.92rem", maxWidth: "540px", margin: "0 auto" }}>
                Experience the identical offline Swift calculations right in your browser before downloading.
              </p>
            </div>
            <LiveToolDemos initialTab={DEMO_TAB_MAP[product.slug]} />
          </div>
        )}

        {/* 2. ARCHITECTURAL FEATURES */}
        <section style={{ marginBottom: "80px" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <div className="badge" style={{ marginBottom: "12px" }}>
              <span>KEY CAPABILITIES</span>
            </div>
            <h2
              style={{
                fontSize: "2rem",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                marginBottom: "8px",
              }}
            >
              Engineered for Pure Velocity
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Zero Electron. Zero background bloat. Built natively for Apple Silicon.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
            }}
          >
            {product.keyFeatures.map((feature, i) => (
              <div
                key={i}
                className="x-card"
                style={{
                  padding: "24px",
                  display: "flex",
                  gap: "14px",
                  alignItems: "flex-start",
                }}
              >
                <div
                  style={{
                    width: "28px",
                    height: "28px",
                    borderRadius: "6px",
                    background: "rgba(34, 197, 94, 0.1)",
                    border: "1px solid rgba(34, 197, 94, 0.2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    marginTop: "2px",
                  }}
                >
                  <CheckCircle2 size={16} color="var(--accent-emerald)" />
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      color: "#ffffff",
                      marginBottom: "6px",
                      fontSize: "0.95rem",
                    }}
                  >
                    Feature #{i + 1}
                  </div>
                  <p
                    style={{
                      color: "var(--text-secondary)",
                      fontSize: "0.85rem",
                      lineHeight: 1.5,
                      margin: 0,
                    }}
                  >
                    {feature}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. TECHNICAL SPECIFICATIONS & SYSTEM PROFILE */}
        <section style={{ marginBottom: "80px" }}>
          <div
            className="x-card"
            style={{
              padding: "36px",
              background: "#080808",
            }}
          >
            <div
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.78rem",
                color: "var(--accent-cyan)",
                marginBottom: "16px",
                letterSpacing: "0.04em",
              }}
            >
              // HARDWARE &amp; RUNTIME PROFILE
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "24px",
              }}
            >
              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.78rem", fontFamily: "var(--font-mono)" }}>
                  BINARY ARCHITECTURE
                </div>
                <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "1.1rem", marginTop: "4px" }}>
                  Universal 2 (ARM64 / x86_64)
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.72rem", marginTop: "2px" }}>
                  Optimized for Apple M1/M2/M3/M4 &amp; Intel
                </div>
              </div>

              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.78rem", fontFamily: "var(--font-mono)" }}>
                  COLD START TIME
                </div>
                <div
                  style={{
                    color: "var(--accent-emerald)",
                    fontWeight: 700,
                    fontSize: "1.1rem",
                    fontFamily: "var(--font-mono)",
                    marginTop: "4px",
                  }}
                >
                  &lt; 35 milliseconds
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.72rem", marginTop: "2px" }}>
                  Instant interactive readiness
                </div>
              </div>

              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.78rem", fontFamily: "var(--font-mono)" }}>
                  NETWORK DEPENDENCY
                </div>
                <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "1.1rem", marginTop: "4px" }}>
                  Air-Gapped (0 outbound requests)
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.72rem", marginTop: "2px" }}>
                  Zero telemetry, zero crash reporting
                </div>
              </div>

              <div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.78rem", fontFamily: "var(--font-mono)" }}>
                  LICENSE MODEL
                </div>
                <div style={{ color: "#ffffff", fontWeight: 700, fontSize: "1.1rem", marginTop: "4px" }}>
                  Perpetual Standalone
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.72rem", marginTop: "2px" }}>
                  Pay once, owned forever, zero expiration
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. COMPARISON AGAINST BLOATWARE */}
        {alternatives.length > 0 && (
          <section style={{ marginBottom: "80px" }}>
            <div style={{ textAlign: "center", marginBottom: "36px" }}>
              <div className="badge badge-blue" style={{ marginBottom: "12px" }}>
                <span>HEAD-TO-HEAD</span>
              </div>
              <h2
                style={{
                  fontSize: "2rem",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#ffffff",
                  marginBottom: "8px",
                }}
              >
                Why Choose {product.name}?
              </h2>
              <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                How {product.name} compares to recurring subscription bloatware.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                gap: "20px",
              }}
            >
              {alternatives.map((alt) => (
                <div
                  key={alt.slug}
                  className="x-card"
                  style={{
                    padding: "28px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "16px",
                      paddingBottom: "12px",
                      borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                        ALTERNATIVE
                      </div>
                      <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#ffffff" }}>
                        vs. {alt.competitorName}
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "0.75rem", color: "#ef4444", fontFamily: "var(--font-mono)" }}>
                        THEIR COST
                      </div>
                      <div style={{ fontSize: "0.9rem", color: "#f87171", fontWeight: 600 }}>
                        {alt.pricingComparison.competitorPrice}
                      </div>
                    </div>
                  </div>

                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-secondary)",
                      lineHeight: 1.5,
                      marginBottom: "20px",
                    }}
                  >
                    {alt.summary}
                  </p>

                  <div style={{ marginBottom: "20px" }}>
                    <div
                      style={{
                        fontSize: "0.75rem",
                        fontFamily: "var(--font-mono)",
                        color: "var(--accent-emerald)",
                        marginBottom: "10px",
                      }}
                    >
                      THE TREXOO ADVANTAGE:
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {alt.comparisons
                        .filter((c) => c.isTrexooAdvantage)
                        .slice(0, 3)
                        .map((comp, idx) => (
                          <div
                            key={idx}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: "8px",
                              fontSize: "0.82rem",
                              color: "#ffffff",
                            }}
                          >
                            <CheckCircle2 size={14} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: "2px" }} />
                            <span>
                              <strong>{comp.feature}:</strong> {comp.trexooTool}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>

                  <Link
                    href={`/compare/${alt.slug}`}
                    className="x-btn-secondary"
                    style={{ width: "100%", justifyContent: "center", fontSize: "0.82rem" }}
                  >
                    Read In-Depth Comparison
                  </Link>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. FREQUENTLY ASKED QUESTIONS */}
        <section style={{ marginBottom: "80px" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <div className="badge" style={{ marginBottom: "12px" }}>
              <span>CLARITY</span>
            </div>
            <h2
              style={{
                fontSize: "2rem",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                marginBottom: "8px",
              }}
            >
              Frequently Asked Questions
            </h2>
            <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
              Direct answers about licensing, offline usage, and compatibility.
            </p>
          </div>

          <div
            style={{
              maxWidth: "800px",
              margin: "0 auto",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
            }}
          >
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="x-card"
                style={{
                  padding: "24px",
                }}
              >
                <h3
                  style={{
                    fontSize: "1.05rem",
                    fontWeight: 600,
                    color: "#ffffff",
                    marginBottom: "10px",
                  }}
                >
                  {faq.question}
                </h3>
                <p
                  style={{
                    color: "var(--text-secondary)",
                    fontSize: "0.9rem",
                    lineHeight: 1.6,
                    margin: 0,
                  }}
                >
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. BOTTOM ACTION BANNER */}
        <section>
          <div
            className="x-card"
            style={{
              padding: "48px 32px",
              textAlign: "center",
              background: "radial-gradient(ellipse at top, rgba(56, 189, 248, 0.15), transparent 70%), #050508",
              border: "1px solid rgba(56, 189, 248, 0.2)",
            }}
          >
            <div className="badge badge-blue" style={{ marginBottom: "16px" }}>
              <span>LIFETIME ACCESS</span>
            </div>
            <h2
              style={{
                fontSize: "clamp(2rem, 3.5vw, 2.8rem)",
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                marginBottom: "12px",
              }}
            >
              Get {product.name} Today
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "1.05rem",
                maxWidth: "520px",
                margin: "0 auto 32px",
                lineHeight: 1.6,
              }}
            >
              Pay ${product.priceUSD.toFixed(2)} once. Never pay a monthly fee. Runs 100% offline on your Mac forever.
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
                href={product.downloadUrl}
                download
                className="x-btn-secondary"
                style={{ padding: "14px 24px", fontSize: "0.9rem" }}
              >
                <Download size={15} />
                <span>Download Free Version (.zip)</span>
              </a>

              <button
                onClick={() => setCheckoutOpen(true)}
                className="x-btn-primary"
                style={{ padding: "14px 28px", fontSize: "0.9rem" }}
              >
                <span>Buy Lifetime License (${product.priceUSD.toFixed(2)})</span>
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Checkout Modal */}
      <CheckoutModal
        product={product}
        isOpen={isCheckoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </div>
  );
}
