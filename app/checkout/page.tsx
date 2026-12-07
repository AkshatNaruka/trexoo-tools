"use client";

import React, { useState, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, PRODUCTS } from "@/lib/products";
import { ShieldCheck, Lock, ArrowRight, CheckCircle2, AlertCircle, ArrowLeft } from "lucide-react";

function CheckoutContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const rawSlug = searchParams.get("product") || "notchly";
  const normalizedSlug = rawSlug
    .replace(/^p_/, "")
    .replace(/_(lifetime|pro)$/, "");
  const product = getProductBySlug(normalizedSlug) || PRODUCTS[0];

  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address to receive your license key.");
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          slug: product.slug,
          productId: product.dodoProductId,
          email,
          name,
          returnUrl: `${window.location.origin}/checkout/success?slug=${product.slug}&email=${encodeURIComponent(email)}`,
        }),
      });

      const data = await response.json();

      // The REST checkout session needs a key with checkout_sessions:write. When
      // that scope is missing (or the API is down) fall back to the product's
      // hosted checkout page, which is always live. A dead Buy button is worse
      // than a redirect that skips our branded form.
      if (!response.ok || !data.checkout_url) {
        if (product.hostedCheckoutUrl) {
          window.location.href = product.hostedCheckoutUrl;
          return;
        }
        throw new Error(data.error || "Failed to initialize checkout session");
      }

      window.location.href = data.checkout_url;
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="container" style={{ padding: "48px 24px 100px", maxWidth: "960px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px", marginBottom: "32px" }}>
        <Link
          href={`/${product.slug}`}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "0.82rem",
            color: "var(--text-muted)",
            fontFamily: "var(--font-mono)",
          }}
        >
          <ArrowLeft size={14} />
          <span>Back to {product.name} (/{product.slug})</span>
        </Link>

        {/* Quick Standalone Tool Switcher */}
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <label
            htmlFor="checkout-tool-select"
            style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}
          >
            STANDALONE TOOL:
          </label>
          <select
            id="checkout-tool-select"
            value={product.slug}
            onChange={(e) => router.push(`/checkout?product=${e.target.value}`)}
            style={{
              background: "#0a0a0f",
              color: "#ffffff",
              border: "1px solid rgba(255, 255, 255, 0.16)",
              borderRadius: "6px",
              padding: "6px 10px",
              fontSize: "0.78rem",
              fontFamily: "var(--font-mono)",
              cursor: "pointer",
            }}
          >
            {PRODUCTS.map((p) => (
              <option key={p.slug} value={p.slug}>
                {p.name} — ${p.priceUSD.toFixed(2)} (One-Time)
              </option>
            ))}
          </select>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(340px, 1fr))",
          gap: "32px",
          alignItems: "start",
        }}
      >
        {/* Order Summary */}
        <div
          className="x-card"
          style={{
            padding: "32px",
            borderRadius: "16px",
            background: "rgba(255, 255, 255, 0.02)",
          }}
        >
          <div
            style={{
              fontSize: "0.72rem",
              fontFamily: "var(--font-mono)",
              color: "var(--accent-emerald)",
              textTransform: "uppercase",
              letterSpacing: "0.08em",
              marginBottom: "8px",
            }}
          >
            STANDALONE LIFETIME LICENSE • ZERO BUNDLES
          </div>
          <h1
            style={{
              fontSize: "2rem",
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#ffffff",
              marginBottom: "8px",
            }}
          >
            {product.name} Pro
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", marginBottom: "24px" }}>
            {product.tagline}
          </p>

          <div
            style={{
              padding: "20px",
              background: "rgba(255, 255, 255, 0.03)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "12px",
              marginBottom: "24px",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "baseline",
                marginBottom: "8px",
              }}
            >
              <span style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>
                Standalone Lifetime License
              </span>
              <span
                style={{
                  fontSize: "1.6rem",
                  fontWeight: 800,
                  fontFamily: "var(--font-mono)",
                  color: "#ffffff",
                }}
              >
                ${product.priceUSD.toFixed(2)}
              </span>
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--accent-emerald)",
                fontFamily: "var(--font-mono)",
              }}
            >
              ✓ One-Time Payment • Zero Recurring Subscriptions • No Bundles
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {product.keyFeatures.slice(0, 4).map((f) => (
              <div
                key={f}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "8px",
                  fontSize: "0.82rem",
                  color: "var(--text-secondary)",
                }}
              >
                <CheckCircle2 size={14} color="var(--accent-emerald)" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{f}</span>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: "24px",
              paddingTop: "20px",
              borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
            }}
          >
            <ShieldCheck size={14} color="var(--accent-emerald)" />
            <span>Processed securely via Dodo Payments</span>
          </div>
        </div>

        {/* Checkout Form */}
        <div
          className="x-card"
          style={{
            padding: "32px",
            borderRadius: "16px",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            background: "#050508",
          }}
        >
          <div
            style={{
              fontSize: "0.78rem",
              fontFamily: "var(--font-mono)",
              color: "var(--text-muted)",
              marginBottom: "6px",
            }}
          >
            STEP 1 OF 2
          </div>
          <h2
            style={{
              fontSize: "1.4rem",
              fontWeight: 700,
              color: "#ffffff",
              marginBottom: "18px",
            }}
          >
            Customer Information
          </h2>

          {error && (
            <div
              style={{
                padding: "12px 14px",
                background: "rgba(239, 68, 68, 0.1)",
                border: "1px solid rgba(239, 68, 68, 0.3)",
                borderRadius: "8px",
                color: "#f87171",
                fontSize: "0.82rem",
                marginBottom: "20px",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <AlertCircle size={15} style={{ flexShrink: 0 }} />\n              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleCheckout}>
            <div style={{ marginBottom: "16px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-secondary)",
                  marginBottom: "6px",
                }}
              >
                EMAIL ADDRESS (FOR LICENSE KEY DELIVERY) *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@example.com"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  background: "#0a0a0f",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  borderRadius: "8px",
                  color: "#ffffff",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div style={{ marginBottom: "24px" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-secondary)",
                  marginBottom: "6px",
                }}
              >
                FULL NAME (OPTIONAL)
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Akshat Naruka"
                style={{
                  width: "100%",
                  padding: "12px 14px",
                  background: "#0a0a0f",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  borderRadius: "8px",
                  color: "#ffffff",
                  fontSize: "0.9rem",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="x-btn-primary"
              style={{
                width: "100%",
                padding: "14px",
                justifyContent: "center",
                fontSize: "0.95rem",
                opacity: isLoading ? 0.7 : 1,
              }}
            >
              {isLoading ? (
                <span>Connecting to Dodo Payments...</span>
              ) : (
                <>
                  <Lock size={15} />
                  <span>Continue to Payment (${product.priceUSD.toFixed(2)})</span>
                  <ArrowRight size={15} />
                </>
              )}
            </button>
          </form>

          <p
            style={{
              fontSize: "0.72rem",
              color: "var(--text-muted)",
              textAlign: "center",
              marginTop: "16px",
              lineHeight: 1.5,
              margin: "16px 0 0",
            }}
          >
            By continuing, you will be redirected to Dodo Payments hosted checkout. Your license key will be delivered instantly on return.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense fallback={<div style={{ padding: "80px 20px", textAlign: "center", color: "var(--text-muted)" }}>Loading checkout...</div>}>
      <CheckoutContent />
    </Suspense>
  );
}
