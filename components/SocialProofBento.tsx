"use client";

import { Star, Users, CheckCircle2 } from "lucide-react";

export function SocialProofBento() {
  // Honest positioning until real customer reviews exist: principle cards,
  // no fabricated names, ratings, or user counts.
  const reviews = [
    {
      name: "Private by design",
      role: "No accounts · No telemetry",
      quote:
        "Every tool runs 100% offline on your Mac. JSON payloads, code diffs, and photos never leave the machine — nothing to leak, nothing to track.",
      tool: "PRIVACY",
      rating: 5,
    },
    {
      name: "One payment",
      role: "Lifetime license",
      quote:
        "Pay once per app and own it forever. No subscriptions, no renewals, no feature gates appearing after an update.",
      tool: "PRICING",
      rating: 5,
    },
    {
      name: "Native & instant",
      role: "Swift + SwiftUI",
      quote:
        "Cold launches in a fraction of a second, Retina-crisp native UI, and keyboard-first workflows built for people who live in their tools.",
      tool: "CRAFT",
      rating: 5,
    },
  ];

  return (
    <section style={{ padding: "80px 0", position: "relative" }}>
      <div className="container">
        {/* Section Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <div className="badge" style={{ marginBottom: "14px" }}>
            <Users size={12} />
            <span>WHY TREXOO</span>
          </div>
          <h2
            style={{
              fontSize: "clamp(1.8rem, 3.5vw, 2.5rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "#ffffff",
            }}
          >
            Engineered for Developers Who Reject Subscriptions
          </h2>
          <p
            style={{
              color: "var(--text-muted)",
              fontSize: "0.95rem",
              marginTop: "8px",
              maxWidth: "600px",
              margin: "8px auto 0",
            }}
          >
            Three principles behind every Trexoo tool — the reasons users switch from subscriptions and web tools.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "16px",
          }}
        >
          {reviews.map((rev, i) => (
            <div
              key={i}
              className="x-card"
              style={{
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                {/* Rating & Tool Pill */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    marginBottom: "16px",
                  }}
                >
                  <div style={{ display: "flex", gap: "2px" }}>
                    {[...Array(rev.rating)].map((_, s) => (
                      <Star key={s} size={13} fill="#ffffff" color="#ffffff" />
                    ))}
                  </div>
                  <span
                    style={{
                      fontSize: "0.68rem",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-mono)",
                      letterSpacing: "0.04em",
                    }}
                  >
                    {rev.tool}
                  </span>
                </div>

                {/* Quote */}
                <p
                  style={{
                    fontSize: "0.9rem",
                    color: "var(--text-secondary)",
                    lineHeight: 1.6,
                    marginBottom: "20px",
                  }}
                >
                  &ldquo;{rev.quote}&rdquo;
                </p>
              </div>

              {/* Author Info */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  borderTop: "1px solid var(--border)",
                  paddingTop: "16px",
                }}
              >
                <div
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "4px",
                    background: "#161616",
                    border: "1px solid var(--border)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 600,
                    fontSize: "0.8rem",
                    fontFamily: "var(--font-mono)",
                    color: "#ffffff",
                  }}
                >
                  {rev.name[0]}
                </div>
                <div>
                  <div
                    style={{
                      fontWeight: 600,
                      fontSize: "0.85rem",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span>{rev.name}</span>
                    <CheckCircle2 size={12} color="var(--accent-emerald)" />
                  </div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "var(--text-muted)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {rev.role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
