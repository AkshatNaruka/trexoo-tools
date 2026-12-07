"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { PRODUCTS, Product, getCategories } from "@/lib/products";
import { openDodoCheckout } from "@/lib/dodo";
import { ArrowUpRight, Check, Download, ExternalLink, Grid, ShieldCheck, X } from "lucide-react";

interface TrexooSuiteSwitcherProps {
  currentSlug: string;
  /** 'light' for daylight/paper/aluminum pages, 'dark' for radar/blueprint/darkroom pages */
  theme?: "light" | "dark";
  accentColor?: string;
}

/**
 * Atlassian-style 9-dot App Switcher + Umbrella Brand Mark.
 * Embeds cleanly inside each product's unique navigation header without imposing a uniform navbar.
 */
export function TrexooSuiteSwitcher({
  currentSlug,
  theme = "dark",
  accentColor = "#2563eb",
}: TrexooSuiteSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      window.addEventListener("keydown", onKeyDown);
      window.addEventListener("mousedown", onClickOutside);
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("mousedown", onClickOutside);
    };
  }, [open]);

  const isLight = theme === "light";
  const categories = getCategories();

  return (
    <div ref={containerRef} style={{ position: "relative", display: "inline-flex", alignItems: "center" }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label="Switch Trexoo standalone product"
        title="Trexoo App Switcher — All 13 Standalone Tools"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          padding: "6px 10px",
          borderRadius: "6px",
          background: open
            ? isLight
              ? "rgba(0,0,0,0.08)"
              : "rgba(255,255,255,0.12)"
            : isLight
            ? "rgba(0,0,0,0.04)"
            : "rgba(255,255,255,0.06)",
          border: `1px solid ${
            isLight ? "rgba(0,0,0,0.12)" : "rgba(255,255,255,0.14)"
          }`,
          color: isLight ? "#111827" : "#f8fafc",
          cursor: "pointer",
          fontSize: "0.75rem",
          fontWeight: 700,
          letterSpacing: "-0.01em",
          fontFamily: "var(--font-sans)",
          transition: "background 0.15s ease, border-color 0.15s ease",
        }}
      >
        {/* 9-dot Atlassian-style Waffle Icon */}
        <svg
          width="14"
          height="14"
          viewBox="0 0 16 16"
          fill="currentColor"
          aria-hidden="true"
          style={{ opacity: 0.85 }}
        >
          <circle cx="3" cy="3" r="1.5" />
          <circle cx="8" cy="3" r="1.5" />
          <circle cx="13" cy="3" r="1.5" />
          <circle cx="3" cy="8" r="1.5" />
          <circle cx="8" cy="8" r="1.5" />
          <circle cx="13" cy="8" r="1.5" />
          <circle cx="3" cy="13" r="1.5" />
          <circle cx="8" cy="13" r="1.5" />
          <circle cx="13" cy="13" r="1.5" />
        </svg>
        <span style={{ opacity: 0.75, fontWeight: 600 }}>Trexoo</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-label="Trexoo Standalone Tools Directory"
          style={{
            position: "absolute",
            top: "calc(100% + 10px)",
            left: 0,
            width: "min(680px, 92vw)",
            background: isLight ? "#ffffff" : "#0c0f17",
            color: isLight ? "#0f172a" : "#f8fafc",
            border: `1px solid ${isLight ? "#e2e8f0" : "rgba(255,255,255,0.14)"}`,
            borderRadius: "12px",
            boxShadow: isLight
              ? "0 24px 60px -12px rgba(15, 23, 42, 0.18), 0 0 0 1px rgba(15, 23, 42, 0.05)"
              : "0 28px 70px -12px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(255, 255, 255, 0.08)",
            padding: "20px",
            zIndex: 9999,
            textAlign: "left",
            fontFamily: "var(--font-sans)",
          }}
        >
          {/* Popover Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              paddingBottom: "14px",
              marginBottom: "16px",
              borderBottom: `1px solid ${isLight ? "#e2e8f0" : "rgba(255,255,255,0.08)"}`,
              gap: "12px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "0.85rem",
                  fontWeight: 800,
                  letterSpacing: "-0.02em",
                }}
              >
                <span>▲ TREXOO NATIVE SUITE</span>
                <span
                  style={{
                    fontSize: "0.68rem",
                    fontFamily: "var(--font-mono)",
                    padding: "2px 7px",
                    borderRadius: "4px",
                    background: isLight ? "#f1f5f9" : "rgba(255,255,255,0.07)",
                    color: accentColor,
                    fontWeight: 700,
                  }}
                >
                  13 STANDALONE APPS • ZERO BUNDLES
                </span>
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: isLight ? "#64748b" : "#94a3b8",
                  marginTop: "2px",
                }}
              >
                Sold individually as one-time purchases. Jump to any tool at{" "}
                <code style={{ fontFamily: "var(--font-mono)" }}>mac.everytools.top/&#123;product&#125;</code>
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Link
                href="/products"
                onClick={() => setOpen(false)}
                style={{
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  color: accentColor,
                  textDecoration: "none",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                  padding: "5px 10px",
                  borderRadius: "6px",
                  background: isLight ? "#f8fafc" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${isLight ? "#e2e8f0" : "rgba(255,255,255,0.1)"}`,
                }}
              >
                <span>All 13 Tools</span>
                <ArrowUpRight size={13} />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close product switcher"
                style={{
                  background: "transparent",
                  border: "none",
                  color: isLight ? "#64748b" : "#94a3b8",
                  cursor: "pointer",
                  padding: "4px",
                  display: "flex",
                }}
              >
                <X size={16} />
              </button>
            </div>
          </div>

          {/* Categorized Grid of All 13 Standalone Products */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))",
              gap: "8px",
              maxHeight: "65vh",
              overflowY: "auto",
            }}
          >
            {PRODUCTS.map((item) => {
              const isCurrent = item.slug === currentSlug;
              return (
                <Link
                  key={item.slug}
                  href={`/${item.slug}`}
                  onClick={() => setOpen(false)}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    textDecoration: "none",
                    background: isCurrent
                      ? isLight
                        ? "#f1f5f9"
                        : "rgba(255,255,255,0.09)"
                      : isLight
                      ? "#f8fafc"
                      : "rgba(255,255,255,0.03)",
                    border: `1px solid ${
                      isCurrent
                        ? accentColor
                        : isLight
                        ? "#e2e8f0"
                        : "rgba(255,255,255,0.07)"
                    }`,
                    transition: "transform 0.12s ease, border-color 0.12s ease",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "6px",
                        marginBottom: "3px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "0.82rem",
                          fontWeight: 700,
                          color: isLight ? "#0f172a" : "#ffffff",
                        }}
                      >
                        {item.name}
                      </span>
                      <span
                        style={{
                          fontSize: "0.7rem",
                          fontFamily: "var(--font-mono)",
                          fontWeight: 700,
                          color: isCurrent
                            ? accentColor
                            : isLight
                            ? "#475569"
                            : "#94a3b8",
                        }}
                      >
                        ${item.priceUSD.toFixed(2)}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: "0.7rem",
                        color: isLight ? "#64748b" : "#94a3b8",
                        lineHeight: 1.35,
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        overflow: "hidden",
                      }}
                    >
                      {item.tagline}
                    </div>
                  </div>
                  <div
                    style={{
                      marginTop: "8px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      fontSize: "0.65rem",
                      fontFamily: "var(--font-mono)",
                      color: isLight ? "#64748b" : "#64748b",
                    }}
                  >
                    <span>/{item.slug}</span>
                    <span>{isCurrent ? "● ACTIVE" : item.platform}</span>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom Bar */}
          <div
            style={{
              marginTop: "14px",
              paddingTop: "12px",
              borderTop: `1px solid ${isLight ? "#e2e8f0" : "rgba(255,255,255,0.08)"}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "8px",
              fontSize: "0.72rem",
              color: isLight ? "#64748b" : "#94a3b8",
            }}
          >
            <span>Each utility is 100% offline, compiled natively in Swift, and sold separately.</span>
            <Link
              href="/"
              onClick={() => setOpen(false)}
              style={{
                color: isLight ? "#0f172a" : "#ffffff",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              Trexoo Studio Home →
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

interface TrexooProductFooterProps {
  product: Product;
  theme?: "light" | "dark";
  bgColor?: string;
  textColor?: string;
  mutedColor?: string;
  borderColor?: string;
  accentColor?: string;
}

/**
 * Theme-adaptive product footer that matches the exact surface polarity of each bespoke tool page
 * while maintaining Atlassian-style cross-navigation across `/{product}` routes.
 */
export function TrexooProductFooter({
  product,
  theme = "dark",
  bgColor,
  textColor,
  mutedColor,
  borderColor,
  accentColor = "#2563eb",
}: TrexooProductFooterProps) {
  const isLight = theme === "light";
  const resolvedBg = bgColor || (isLight ? "#f4f3ef" : "#06080d");
  const resolvedText = textColor || (isLight ? "#111827" : "#f8fafc");
  const resolvedMuted = mutedColor || (isLight ? "#57534e" : "#94a3b8");
  const resolvedBorder = borderColor || (isLight ? "rgba(0,0,0,0.1)" : "rgba(255,255,255,0.1)");

  const siblingTools = PRODUCTS.filter(
    (p) => p.category === product.category && p.slug !== product.slug
  );
  const otherTools = PRODUCTS.filter(
    (p) => p.category !== product.category && p.slug !== product.slug
  ).slice(0, 6);

  return (
    <footer
      style={{
        background: resolvedBg,
        color: resolvedText,
        borderTop: `1px solid ${resolvedBorder}`,
        padding: "56px 24px 44px",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "36px",
            paddingBottom: "40px",
            borderBottom: `1px solid ${resolvedBorder}`,
          }}
        >
          {/* Product Identity Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
              <span
                style={{
                  fontWeight: 800,
                  fontSize: "1.05rem",
                  letterSpacing: "-0.02em",
                  color: resolvedText,
                }}
              >
                {product.name}
              </span>
              <span
                style={{
                  fontSize: "0.68rem",
                  fontFamily: "var(--font-mono)",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  border: `1px solid ${resolvedBorder}`,
                  color: accentColor,
                  fontWeight: 700,
                }}
              >
                ${product.priceUSD.toFixed(2)} ONCE
              </span>
            </div>
            <p
              style={{
                fontSize: "0.82rem",
                color: resolvedMuted,
                lineHeight: 1.55,
                marginBottom: "14px",
              }}
            >
              {product.tagline}
            </p>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              <button
                type="button"
                onClick={() => openDodoCheckout(product.slug)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "6px",
                  background: accentColor,
                  color: "#ffffff",
                  border: "none",
                  fontSize: "0.76rem",
                  fontWeight: 700,
                  cursor: "pointer",
                }}
              >
                Buy Standalone (${product.priceUSD.toFixed(2)})
              </button>
              <a
                href={product.downloadUrl}
                download
                style={{
                  padding: "7px 12px",
                  borderRadius: "6px",
                  border: `1px solid ${resolvedBorder}`,
                  color: resolvedText,
                  fontSize: "0.76rem",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Download .zip
              </a>
            </div>
          </div>

          {/* Same-Category Standalone Tools */}
          <div>
            <div
              style={{
                fontSize: "0.7rem",
                fontFamily: "var(--font-mono)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: resolvedMuted,
                fontWeight: 700,
                marginBottom: "12px",
              }}
            >
              More in {product.category}
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
              {siblingTools.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    style={{
                      fontSize: "0.82rem",
                      color: resolvedText,
                      textDecoration: "none",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{p.name}</span>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        fontFamily: "var(--font-mono)",
                        color: resolvedMuted,
                      }}
                    >
                      /{p.slug} • ${p.priceUSD.toFixed(2)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Other Standalone Tools in the Suite */}
          <div>
            <div
              style={{
                fontSize: "0.7rem",
                fontFamily: "var(--font-mono)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: resolvedMuted,
                fontWeight: 700,
                marginBottom: "12px",
              }}
            >
              Trexoo Standalone Suite
            </div>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "8px" }}>
              {otherTools.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${p.slug}`}
                    style={{
                      fontSize: "0.82rem",
                      color: resolvedText,
                      textDecoration: "none",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>{p.name}</span>
                    <span
                      style={{
                        fontSize: "0.72rem",
                        fontFamily: "var(--font-mono)",
                        color: resolvedMuted,
                      }}
                    >
                      /{p.slug} • ${p.priceUSD.toFixed(2)}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ownership Policy */}
          <div>
            <div
              style={{
                fontSize: "0.7rem",
                fontFamily: "var(--font-mono)",
                textTransform: "uppercase",
                letterSpacing: "0.08em",
                color: resolvedMuted,
                fontWeight: 700,
                marginBottom: "12px",
              }}
            >
              Standalone Ownership Policy
            </div>
            <p style={{ fontSize: "0.78rem", color: resolvedMuted, lineHeight: 1.55, marginBottom: "12px" }}>
              Every Trexoo tool is sold individually with a permanent offline license. Zero bundles, zero subscriptions, zero telemetry.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "0.78rem" }}>
              <Link href="/products" style={{ color: accentColor, fontWeight: 700, textDecoration: "none" }}>
                Browse All 13 Tools (/products) →
              </Link>
              <Link href={`/checkout?product=${product.slug}`} style={{ color: resolvedText, textDecoration: "none" }}>
                Direct License Checkout (/checkout?product={product.slug})
              </Link>
              <Link href="/" style={{ color: resolvedMuted, textDecoration: "none" }}>
                Trexoo Studio Home (/)
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Route Bar */}
        <div
          style={{
            paddingTop: "24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            fontSize: "0.72rem",
            fontFamily: "var(--font-mono)",
            color: resolvedMuted,
          }}
        >
          <div>
            © {new Date().getFullYear()} Trexoo Studio • {product.name} (/{product.slug} &amp; mac.everytools.top/{product.slug})
          </div>
          <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
            <span>SOLD SEPARATELY</span>
            <span>•</span>
            <span>ZERO BUNDLES</span>
            <span>•</span>
            <span>100% OFFLINE SWIFT BINARY</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
