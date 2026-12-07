"use client";

import { useState } from "react";
import { Product } from "@/lib/products";
import { X, Lock, ArrowRight, Loader2, Sparkles, CheckCircle2 } from "lucide-react";

interface CheckoutModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export function CheckoutModal({ product, isOpen, onClose }: CheckoutModalProps) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: product.slug,
          email: email.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.checkout_url) {
        throw new Error(data.error || "Could not create checkout session.");
      }

      // Instant redirect to Dodo Payments checkout page
      window.location.href = data.checkout_url;
    } catch (err: any) {
      setError(err.message || "Checkout initiation failed. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div style={{
      position: "fixed",
      inset: 0,
      zIndex: 100,
      backgroundColor: "rgba(0, 0, 0, 0.75)",
      backdropFilter: "blur(8px)",
      WebkitBackdropFilter: "blur(8px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "20px",
    }}>
      <div className="glass-card" style={{
        maxWidth: "480px",
        width: "100%",
        padding: "32px",
        position: "relative",
        boxShadow: "0 24px 48px -12px rgba(0, 0, 0, 0.8), 0 0 40px rgba(59, 130, 246, 0.2)",
      }}>
        {/* Close Button */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "20px",
            right: "20px",
            background: "none",
            border: "none",
            color: "var(--text-muted)",
            cursor: "pointer",
            padding: "4px",
          }}
        >
          <X size={20} />
        </button>

        {/* Product summary */}
        <div style={{ marginBottom: "24px" }}>
          <div className="badge badge-purple" style={{ marginBottom: "12px" }}>
            <Sparkles size={12} />
            <span>One-Time Lifetime Unlock</span>
          </div>
          <h3 style={{ fontSize: "1.5rem", fontWeight: 800, marginBottom: "6px" }}>
            Get {product.name}
          </h3>
          <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)" }}>
            {product.tagline}
          </p>
        </div>

        {/* Price Tag */}
        <div style={{
          display: "flex",
          alignItems: "baseline",
          gap: "8px",
          padding: "16px",
          borderRadius: "var(--radius-sm)",
          background: "rgba(255, 255, 255, 0.03)",
          border: "1px solid var(--border-color)",
          marginBottom: "24px",
        }}>
          <span style={{ fontSize: "2rem", fontWeight: 800, color: "#fff" }}>
            ${product.priceUSD.toFixed(2)}
          </span>
          <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>
            USD • Single payment, no subscriptions
          </span>
        </div>

        {/* Key Inclusions */}
        <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginBottom: "24px", fontSize: "0.85rem", color: "var(--text-secondary)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <CheckCircle2 size={16} color="#10b981" />
            <span>Instant download & license key delivery</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <CheckCircle2 size={16} color="#10b981" />
            <span>Works 100% offline with zero telemetry</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <CheckCircle2 size={16} color="#10b981" />
            <span>All minor and major updates included</span>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleCheckout}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ display: "block", fontSize: "0.85rem", fontWeight: 600, marginBottom: "8px", color: "var(--text-secondary)" }}>
              Where should we send your license key?
            </label>
            <input
              type="email"
              required
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={{
                width: "100%",
                padding: "12px 16px",
                borderRadius: "var(--radius-sm)",
                background: "rgba(0, 0, 0, 0.4)",
                border: "1px solid var(--border-color)",
                color: "#fff",
                fontSize: "0.95rem",
                outline: "none",
              }}
            />
          </div>

          {error && (
            <div style={{
              padding: "10px 14px",
              borderRadius: "var(--radius-sm)",
              background: "rgba(239, 68, 68, 0.15)",
              border: "1px solid rgba(239, 68, 68, 0.3)",
              color: "#f87171",
              fontSize: "0.85rem",
              marginBottom: "16px",
            }}>
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
            style={{ width: "100%", padding: "14px 20px" }}
          >
            {loading ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                <span>Redirecting to Dodo Payments...</span>
              </>
            ) : (
              <>
                <span>Continue to Checkout (${product.priceUSD.toFixed(2)})</span>
                <ArrowRight size={18} />
              </>
            )}
          </button>
        </form>

        <div style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "6px",
          marginTop: "16px",
          fontSize: "0.75rem",
          color: "var(--text-muted)",
        }}>
          <Lock size={12} />
          <span>Encrypted payment processed securely by Dodo Payments</span>
        </div>
      </div>
    </div>
  );
}
