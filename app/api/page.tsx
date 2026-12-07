import { Metadata } from "next";
import Link from "next/link";
import { CodeTerminalWorkbench } from "@/components/CodeTerminalWorkbench";
import {
  Code,
  Terminal,
  Zap,
  Lock,
  ArrowRight,
  Key,
  ShieldCheck,
  Server,
  Layers,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Developer APIs & Tools | Trexoo",
  description:
    "Unified developer platform for lifetime license verification, zero-auth checkout webhooks, and direct app distribution.",
  alternates: {
    canonical: "https://mac.everytools.top/api",
  },
  openGraph: {
    title: "Developer APIs & Tools | Trexoo",
    description: "Lightweight, zero-auth APIs for license validation and app distribution.",
    url: "https://mac.everytools.top/api",
    siteName: "Trexoo",
    type: "website",
  },
};

export default function ApiPlatformPage() {
  return (
    <div style={{ position: "relative" }}>
      {/* 1. HERO SECTION */}
      <section
        style={{
          paddingTop: "90px",
          paddingBottom: "60px",
          textAlign: "center",
          position: "relative",
        }}
      >
        <div
          className="container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          {/* Badge */}
          <div className="badge" style={{ marginBottom: "24px" }}>
            <Code size={12} />
            <span>DEVELOPER INFRASTRUCTURE // UNIFIED APIS</span>
          </div>

          <h1
            className="hero-title"
            style={{
              marginBottom: "20px",
              maxWidth: "880px",
            }}
          >
            ONE UNIFIED API.
            <br />
            ZERO TELEMETRY OVERHEAD.
          </h1>

          <p
            className="hero-subtitle"
            style={{
              marginBottom: "36px",
              maxWidth: "640px",
            }}
          >
            Programmatic license validation, headless checkout sessions, and
            automated app distribution. Clean JSON contracts with sub-40ms
            edge response times.
          </p>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
              marginBottom: "56px",
            }}
          >
            <a
              href="#endpoints"
              className="x-btn-primary"
              style={{ padding: "10px 22px" }}
            >
              <span>Explore Endpoints</span>
              <ArrowRight size={14} />
            </a>

            <Link
              href="/ios"
              className="x-btn-secondary"
              style={{ padding: "10px 22px" }}
            >
              <span>View Native Apps</span>
            </Link>
          </div>

          {/* Interactive Code Switcher */}
          <CodeTerminalWorkbench />
        </div>
      </section>

      {/* 2. ENDPOINTS SPECIFICATION */}
      <section id="endpoints" style={{ padding: "80px 0" }}>
        <div className="container">
          <div style={{ textAlign: "center", marginBottom: "48px" }}>
            <div className="badge" style={{ marginBottom: "12px" }}>
              <Server size={12} />
              <span>PRODUCTION ENDPOINTS</span>
            </div>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#ffffff",
              }}
            >
              Core Developer Endpoints
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                maxWidth: "580px",
                margin: "8px auto 0",
                fontSize: "0.92rem",
              }}
            >
              Stateless, privacy-guaranteed REST endpoints designed for desktop and web applications.
            </p>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "16px",
            }}
          >
            {/* Endpoint 1 */}
            <div className="x-card" style={{ padding: "28px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontFamily: "var(--font-mono)",
                    color: "var(--accent-emerald)",
                    background: "rgba(16, 185, 129, 0.1)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    border: "1px solid rgba(16, 185, 129, 0.2)",
                  }}
                >
                  POST /api/license/verify
                </span>
                <Key size={16} color="var(--text-muted)" />
              </div>

              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  color: "#ffffff",
                  marginBottom: "8px",
                  letterSpacing: "-0.02em",
                }}
              >
                Offline License Verification
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                  marginBottom: "16px",
                }}
              >
                Validates an activation key against a cryptographic machine fingerprint. Allows perpetual offline grace periods so apps run without continuous connectivity.
              </p>

              <div
                style={{
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-secondary)",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "12px",
                }}
              >
                RATE LIMIT: 1,000 REQ/MIN • SIGNED ECDSA
              </div>
            </div>

            {/* Endpoint 2 */}
            <div className="x-card" style={{ padding: "28px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontFamily: "var(--font-mono)",
                    color: "#38bdf8",
                    background: "rgba(56, 189, 248, 0.1)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    border: "1px solid rgba(56, 189, 248, 0.2)",
                  }}
                >
                  POST /api/checkout
                </span>
                <Zap size={16} color="var(--text-muted)" />
              </div>

              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  color: "#ffffff",
                  marginBottom: "8px",
                  letterSpacing: "-0.02em",
                }}
              >
                Zero-Auth Checkout Creation
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                  marginBottom: "16px",
                }}
              >
                Generates a Dodo Payments payment session with product ID, billing address, and return redirect without requiring user login or passwords.
              </p>

              <div
                style={{
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-secondary)",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "12px",
                }}
              >
                WEBHOOK CALLBACK • DODO SIGNATURE VERIFIED
              </div>
            </div>

            {/* Endpoint 3 */}
            <div className="x-card" style={{ padding: "28px" }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.72rem",
                    fontFamily: "var(--font-mono)",
                    color: "#f59e0b",
                    background: "rgba(245, 158, 11, 0.1)",
                    padding: "3px 8px",
                    borderRadius: "4px",
                    border: "1px solid rgba(245, 158, 11, 0.2)",
                  }}
                >
                  POST /api/webhook/dodo-payments
                </span>
                <ShieldCheck size={16} color="var(--text-muted)" />
              </div>

              <h3
                style={{
                  fontSize: "1.15rem",
                  fontWeight: 600,
                  color: "#ffffff",
                  marginBottom: "8px",
                  letterSpacing: "-0.02em",
                }}
              >
                Payment &amp; License Dispatch Webhook
              </h3>
              <p
                style={{
                  fontSize: "0.85rem",
                  color: "var(--text-muted)",
                  lineHeight: 1.6,
                  marginBottom: "16px",
                }}
              >
                Processes cryptographic signature-verified payment confirmations, issues unique lifetime license tokens, and dispatches customer receipts.
              </p>

              <div
                style={{
                  fontSize: "0.75rem",
                  fontFamily: "var(--font-mono)",
                  color: "var(--text-secondary)",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "12px",
                }}
              >
                HMAC-SHA256 SIGNED • IDEMPOTENT EXECUTION
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEVELOPER CTA */}
      <section style={{ paddingBottom: "100px" }}>
        <div className="container">
          <div
            className="x-card"
            style={{
              padding: "48px 32px",
              textAlign: "center",
              border: "1px solid rgba(255, 255, 255, 0.15)",
            }}
          >
            <div className="badge" style={{ marginBottom: "14px" }}>
              <span>INTEGRATE TREXOO</span>
            </div>
            <h2
              style={{
                fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
                fontWeight: 700,
                letterSpacing: "-0.03em",
                color: "#ffffff",
                marginBottom: "12px",
              }}
            >
              Ready to build with Trexoo APIs?
            </h2>
            <p
              style={{
                color: "var(--text-muted)",
                fontSize: "0.95rem",
                maxWidth: "520px",
                margin: "0 auto 28px",
              }}
            >
              Get started with our SDKs or explore the native applications engineered using these exact APIs.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "12px", flexWrap: "wrap" }}>
              <Link
                href="/ios"
                className="x-btn-primary"
                style={{ padding: "10px 24px" }}
              >
                <span>Browse Native Apps</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
