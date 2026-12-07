"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { getProductBySlug, PRODUCTS } from "@/lib/products";
import {
  CheckCircle2,
  Copy,
  Check,
  Download,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  Key,
  Terminal,
  Shield
} from "lucide-react";

function CheckoutSuccessContent() {
  const searchParams = useSearchParams();
  const paymentId = searchParams.get("payment_id") || "pay_demo_success";
  // Demo mode: mock checkouts (no DODO key configured) carry mock_pay_ ids and
  // must NEVER present as real charges. Real Dodo return URLs carry live ids.
  const isDemoCheckout = paymentId.startsWith("mock_") || paymentId === "pay_demo_success";
  const emailParam = searchParams.get("email") || "your-email@example.com";
  const slug = searchParams.get("slug") || searchParams.get("product") || "jsonlens";
  const product = getProductBySlug(slug) || PRODUCTS[0];

  const [email, setEmail] = useState(emailParam);
  const [rawLicense, setRawLicense] = useState(
    searchParams.get("license_key") ||
      (isDemoCheckout ? `TREXOO-DEMO-${product.slug.toUpperCase()}` : "Verifying payment with Dodo Payments...")
  );
  const [verifying, setVerifying] = useState(!isDemoCheckout && !searchParams.get("license_key"));

  useEffect(() => {
    if (isDemoCheckout || searchParams.get("license_key")) return;
    let cancelled = false;
    fetch(`/api/checkout/verify?payment_id=${encodeURIComponent(paymentId)}&slug=${encodeURIComponent(product.slug)}`)
      .then((r) => r.json())
      .then((data) => {
        if (cancelled) return;
        if (data.verified && data.licenseKey) {
          setRawLicense(data.licenseKey);
          if (data.email) setEmail(data.email);
        } else {
          setRawLicense("Payment verification pending. Check your receipt email or reload in a few seconds.");
        }
        setVerifying(false);
      })
      .catch(() => {
        if (!cancelled) {
          setRawLicense("Could not verify payment right now. Reload this page to retry.");
          setVerifying(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isDemoCheckout, paymentId, product.slug, searchParams]);

  const [copiedLicense, setCopiedLicense] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState(false);

  const handleCopyLicense = () => {
    navigator.clipboard.writeText(rawLicense);
    setCopiedLicense(true);
    setTimeout(() => setCopiedLicense(false), 2000);
  };

  const handleCopyCommand = () => {
    navigator.clipboard.writeText(product.terminalCommand);
    setCopiedCommand(true);
    setTimeout(() => setCopiedCommand(false), 2000);
  };

  return (
    <div style={{ paddingTop: "60px", paddingBottom: "100px" }}>
      <div className="container" style={{ maxWidth: "720px" }}>
        <div
          className="glass-card"
          style={{
            padding: "48px 36px",
            textAlign: "center",
            border: "1px solid rgba(16, 185, 129, 0.3)",
            boxShadow: "0 20px 40px rgba(0,0,0,0.6), 0 0 30px rgba(16, 185, 129, 0.15)"
          }}
        >
          {/* Green Check Badge */}
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "50%",
              background: "rgba(16, 185, 129, 0.15)",
              color: "#34d399",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto 20px"
            }}
          >
            <CheckCircle2 size={36} />
          </div>

          {isDemoCheckout && (
            <div
              className="badge"
              style={{
                marginBottom: "12px",
                background: "rgba(245, 158, 11, 0.12)",
                border: "1px solid rgba(245, 158, 11, 0.4)",
                color: "#fbbf24"
              }}
            >
              <span>Demo checkout — no charge was made, demo key below</span>
            </div>
          )}

          <div className="badge badge-green" style={{ marginBottom: "12px" }}>
            <ShieldCheck size={14} />
            <span>{isDemoCheckout ? "Demo Flow Complete" : "Order Confirmed • Lifetime Access Granted"}</span>
          </div>

          <h1 style={{ fontSize: "2.4rem", fontWeight: 800, marginBottom: "8px", letterSpacing: "-0.02em" }}>
            Thank You for Unlocking {product.name}!
          </h1>
          <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", marginBottom: "32px" }}>
            {isDemoCheckout ? (
              <>This is a demo checkout for <strong style={{ color: "#fff" }}>{email}</strong> — connect Dodo Payments to accept real orders.</>
            ) : (
              <>A confirmation receipt and license backup has been recorded for{" "}
              <strong style={{ color: "#fff" }}>{email}</strong>.</>
            )}
          </p>

          {/* License Key Card */}
          <div
            style={{
              padding: "20px",
              borderRadius: "var(--radius-md)",
              background: "rgba(0, 0, 0, 0.5)",
              border: "1px solid var(--border-color)",
              marginBottom: "32px",
              textAlign: "left"
            }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "8px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.8rem",
                  color: "var(--text-muted)",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  fontWeight: 600
                }}
              >
                <Key size={14} />
                <span>Your Lifetime License Key</span>
              </div>
              <span style={{ fontSize: "0.75rem", color: "var(--accent-emerald)", fontWeight: 600 }}>
                {product.slug === "spaceex" ? "Personal License (1 Mac · Offline Ed25519)" : "Lifetime Offline License"}
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                background: "rgba(255, 255, 255, 0.03)",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                border: "1px solid rgba(255, 255, 255, 0.08)"
              }}
            >
              <code
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "1.05rem",
                  color: "#60a5fa",
                  fontWeight: 700,
                  letterSpacing: "0.05em",
                  wordBreak: "break-all"
                }}
              >
                {rawLicense}
              </code>

              <button
                onClick={handleCopyLicense}
                className="btn-secondary"
                style={{ padding: "8px 14px", fontSize: "0.8rem", flexShrink: 0 }}
              >
                {copiedLicense ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                <span>{copiedLicense ? "Copied!" : "Copy"}</span>
              </button>
            </div>
          </div>

          {/* Direct Download & Setup */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", marginBottom: "36px" }}>
            <a
              href={product.downloadUrl}
              download
              className="btn-primary"
              style={{ width: "100%", padding: "16px", fontSize: "1.05rem", justifyContent: "center" }}
            >
              <Download size={18} />
              <span>
                {verifying
                  ? "Verifying Order..."
                  : `Download ${product.name} (${product.downloadUrl.endsWith(".dmg") ? ".dmg" : ".zip"})`}
              </span>
            </a>

            {/* 1-Line Terminal Option */}
            <div
              style={{
                background: "rgba(0,0,0,0.6)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "8px",
                padding: "14px 18px",
                textAlign: "left"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.75rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                  <Terminal size={12} color="var(--accent-blue)" />
                  <span>Or Install via Terminal (Gatekeeper Quarantine Removed):</span>
                </div>
                <button
                  onClick={handleCopyCommand}
                  style={{
                    background: "none",
                    border: "none",
                    color: copiedCommand ? "var(--accent-emerald)" : "var(--text-muted)",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  {copiedCommand ? <Check size={12} /> : <Copy size={12} />}
                  {copiedCommand ? "Copied!" : "Copy Command"}
                </button>
              </div>
              <pre
                style={{
                  margin: 0,
                  color: "#93c5fd",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.82rem",
                  overflowX: "auto"
                }}
              >
                {product.terminalCommand}
              </pre>
            </div>
          </div>

          {/* Quick 3-Step Setup */}
          <div style={{ textAlign: "left", borderTop: "1px solid var(--border-color)", paddingTop: "24px" }}>
            <h3 style={{ fontSize: "1rem", fontWeight: 700, marginBottom: "14px", color: "var(--text-primary)" }}>
              Instant 30-Second Activation
            </h3>
            <ol
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                fontSize: "0.85rem",
                color: "var(--text-secondary)",
                paddingLeft: "18px"
              }}
            >
              <li>Unzip and drag <strong>{product.name}.app</strong> into your <strong>/Applications</strong> folder.</li>
              <li>Launch the app. Because quarantine is stripped, it opens instantly without warnings.</li>
              <li>Paste your license key in the unlock prompt to enable full lifetime features.</li>
            </ol>
          </div>

          <div style={{ marginTop: "32px" }}>
            <Link href="/" className="btn-secondary" style={{ display: "inline-flex", fontSize: "0.85rem" }}>
              <span>Explore More Standalone Tools</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div style={{ minHeight: "60vh", display: "flex", alignItems: "center", justifyContent: "center" }}>
          Loading order details...
        </div>
      }
    >
      <CheckoutSuccessContent />
    </Suspense>
  );
}
