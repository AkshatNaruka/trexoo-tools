"use client";

import { useState } from "react";
import Link from "next/link";
import { Product } from "@/lib/products";
import { CheckoutModal } from "./CheckoutModal";
import {
  ArrowRight,
  Apple,
  Download,
  Terminal,
  Check,
  Copy,
  Shield,
  CheckCircle2,
  Globe,
} from "lucide-react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isCheckoutOpen, setCheckoutOpen] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);

  const copyCommand = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(product.terminalCommand);
    setCopiedCommand(true);
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  const subdomainLabel = `mac.everytools.top/${product.slug}`;

  return (
    <>
      <div
        className="x-card"
        style={{
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          height: "100%",
          position: "relative",
          background: "#080808",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "14px",
          transition: "border-color 0.2s ease, transform 0.2s ease",
        }}
      >
        <div>
          {/* Header Row: Category Badge & Platform */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
              flexWrap: "wrap",
              gap: "8px",
            }}
          >
            <span className="badge">{product.category}</span>
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <span
                style={{
                  fontSize: "0.72rem",
                  color: "rgba(255, 255, 255, 0.5)",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontFamily: "var(--font-mono)",
                  padding: "2px 6px",
                  borderRadius: "4px",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                }}
                title={`Dedicated subdomain: https://${subdomainLabel}`}
              >
                <Globe size={11} color="var(--accent-cyan)" />
                {subdomainLabel}
              </span>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "var(--text-muted)",
                  display: "flex",
                  alignItems: "center",
                  gap: "4px",
                  fontFamily: "var(--font-mono)",
                }}
              >
                <Apple size={13} />
                {product.platform}
              </span>
            </div>
          </div>

          {/* Title & Tagline */}
          <Link href={`/${product.slug}`} style={{ display: "block", textDecoration: "none" }}>
            <h3
              style={{
                fontSize: "1.3rem",
                fontWeight: 700,
                letterSpacing: "-0.02em",
                marginBottom: "6px",
                color: "#ffffff",
              }}
            >
              {product.name}
            </h3>
            <p
              style={{
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                lineHeight: 1.5,
                marginBottom: "16px",
              }}
            >
              {product.tagline}
            </p>
          </Link>

          {/* Product Screenshot Preview */}
          {product.image && (
            <Link
              href={`/${product.slug}`}
              style={{
                display: "block",
                marginBottom: "18px",
                borderRadius: "10px",
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.1)",
              }}
            >
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  aspectRatio: "16/9",
                  overflow: "hidden",
                  backgroundColor: "#060606",
                }}
              >
                <img
                  src={product.image}
                  alt={`${product.name} interface preview`}
                  loading="lazy"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.04)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                />
              </div>
            </Link>
          )}

          {/* Key Features (Top 3) */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              marginBottom: "20px",
            }}
          >
            {product.keyFeatures.slice(0, 3).map((feature, i) => (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                  fontSize: "0.78rem",
                  color: "var(--text-muted)",
                }}
              >
                <CheckCircle2
                  size={14}
                  color="#10b981"
                  style={{ marginTop: "2px", flexShrink: 0 }}
                />
                <span>{feature}</span>
              </div>
            ))}
          </div>

          {/* Optional Terminal Install Toggle */}
          <div style={{ marginBottom: "20px" }}>
            <div
              onClick={() => setShowTerminal(!showTerminal)}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                background: "rgba(255, 255, 255, 0.03)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "0.75rem",
                color: "var(--text-muted)",
                transition: "background 0.15s ease",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                <Terminal size={12} color="var(--accent-emerald)" />
                <span style={{ color: "var(--text-secondary)" }}>Terminal Install</span>
              </div>
              <span style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)" }}>
                {showTerminal ? "Hide" : "Show"}
              </span>
            </div>

            {showTerminal && (
              <div
                style={{
                  marginTop: "6px",
                  padding: "10px 12px",
                  background: "#050505",
                  borderRadius: "6px",
                  border: "1px solid #1f1f1f",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.72rem",
                  color: "#93c5fd",
                  wordBreak: "break-all",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <span>{product.terminalCommand}</span>
                  <button
                    onClick={copyCommand}
                    style={{
                      background: "none",
                      border: "none",
                      color: copiedCommand ? "#10b981" : "var(--text-muted)",
                      cursor: "pointer",
                      padding: "2px 6px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                    }}
                  >
                    {copiedCommand ? <Check size={11} /> : <Copy size={11} />}
                    <span>{copiedCommand ? "Copied" : "Copy"}</span>
                  </button>
                </div>
                <div
                  style={{
                    color: "#10b981",
                    fontSize: "0.68rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  <Shield size={10} /> Verified safe for macOS Sequoia & Sonoma
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer Row: Price & Actions */}
        <div
          style={{
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            paddingTop: "16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "10px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "1.3rem",
                fontWeight: 800,
                color: "#ffffff",
                fontFamily: "var(--font-mono)",
              }}
            >
              ${product.priceUSD.toFixed(2)}
            </div>
            <div
              style={{
                fontSize: "0.68rem",
                fontFamily: "var(--font-mono)",
                color: "var(--accent-emerald)",
                letterSpacing: "0.03em",
              }}
            >
              One-Time • Never Bundled
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <a
              href={product.downloadUrl}
              download
              className="btn-secondary"
              title="Download App (.zip)"
              style={{
                padding: "7px 12px",
                fontSize: "0.78rem",
              }}
            >
              <Download size={13} />
              <span>Download</span>
            </a>

            <button
              onClick={() => setCheckoutOpen(true)}
              className="btn-primary"
              style={{
                padding: "7px 14px",
                fontSize: "0.82rem",
              }}
            >
              <span>Buy Once</span>
              <ArrowRight size={12} />
            </button>
          </div>
        </div>
      </div>

      <CheckoutModal
        product={product}
        isOpen={isCheckoutOpen}
        onClose={() => setCheckoutOpen(false)}
      />
    </>
  );
}
