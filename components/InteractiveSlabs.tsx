"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Apple, Code, Globe, Shield, Zap, Sparkles } from "lucide-react";

export function InteractiveSlabs() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const slabs = [
    {
      id: "native-apps",
      title: "Native Apple Apps",
      subtitle: "Fast, Lightweight Mac & iPhone Apps",
      badge: "13 STANDALONE APPS",
      accent: "#ffffff",
      bgGradient: "linear-gradient(145deg, #12141a 0%, #08090b 100%)",
      description:
        "Blazingly fast standalone apps built specifically for Mac and iPhone. Reclaim storage, manage network connections, customize your notch, and format files offline with zero monthly subscriptions.",
      pills: ["SpaceEX", "PortPilot", "Notchly", "JSONLens", "HashCheck", "SubnetMate"],
      link: "/ios",
      cta: "Explore All 13 Native Apps",
    },
    {
      id: "developer-apis",
      title: "Developer APIs & Tools",
      subtitle: "Simple Automation & License Tools",
      badge: "LIGHTWEIGHT & FAST",
      accent: "#38bdf8",
      bgGradient: "linear-gradient(145deg, #0c1524 0%, #06090f 100%)",
      description:
        "Simple, reliable developer tools and APIs for license activation, one-click checkout, and instant app delivery.",
      pills: ["POST /api/license/verify", "POST /api/checkout", "Signed Webhooks", "Zero-Auth CLI"],
      link: "/api",
      cta: "View API Documentation",
    },
    {
      id: "web-runtimes",
      title: "Web & SaaS Products",
      subtitle: "Cloud Apps & Founder Tools",
      badge: "11+ LIVE PLATFORMS",
      accent: "#34d399",
      bgGradient: "linear-gradient(145deg, #0d1a14 0%, #060c09 100%)",
      description:
        "Modern, high-utility web applications built for founders, engineers, and creators. Explore SaasUji, SkillUply, StealTheSpot, Timertia, RESTerX, and more.",
      pills: ["SaasUji", "SkillUply", "StealTheSpot", "Timertia", "RESTerX"],
      link: "/web",
      cta: "Explore SaaS & Web Apps",
    },
  ];

  return (
    <div style={{ width: "100%", margin: "0 auto" }}>
      {/* Slabs Flex Container */}
      <div
        style={{
          display: "flex",
          gap: "14px",
          minHeight: "440px",
          width: "100%",
          flexDirection: "row",
        }}
        className="slabs-wrapper"
      >
        {slabs.map((slab, idx) => {
          const isActive = activeTab === idx;

          return (
            <div
              key={slab.id}
              onClick={() => setActiveTab(idx)}
              onMouseEnter={() => setActiveTab(idx)}
              style={{
                flex: isActive ? "3.2 1 0" : "0.8 1 0",
                minWidth: isActive ? "320px" : "80px",
                borderRadius: "22px",
                background: slab.bgGradient,
                border: isActive
                  ? "1px solid rgba(255, 255, 255, 0.25)"
                  : "1px solid rgba(255, 255, 255, 0.08)",
                overflow: "hidden",
                position: "relative",
                cursor: isActive ? "default" : "pointer",
                transition: "flex 0.55s cubic-bezier(0.4, 0, 0.2, 1), border-color 0.3s ease",
                padding: isActive ? "36px 32px" : "24px 14px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: isActive ? "0 20px 40px -10px rgba(0, 0, 0, 0.8)" : "none",
              }}
            >
              {/* COLLAPSED STATE (Vertical label) */}
              {!isActive && (
                <div
                  style={{
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "16px",
                  }}
                >
                  <div
                    style={{
                      writingMode: "vertical-rl",
                      transform: "rotate(180deg)",
                      fontSize: "13px",
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      textTransform: "uppercase",
                      color: "rgba(255, 255, 255, 0.6)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {slab.title}
                  </div>
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: slab.accent,
                    }}
                  />
                </div>
              )}

              {/* ACTIVE EXPANDED CONTENT */}
              {isActive && (
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    height: "100%",
                    animation: "fadeIn 0.3s ease",
                  }}
                >
                  <div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "10px",
                        marginBottom: "18px",
                      }}
                    >
                      <span
                        className="badge"
                        style={{
                          background: "rgba(255, 255, 255, 0.06)",
                          borderColor: "rgba(255, 255, 255, 0.14)",
                          color: slab.accent,
                        }}
                      >
                        {slab.badge}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: "clamp(1.6rem, 2.5vw, 2.2rem)",
                        fontWeight: 700,
                        color: "#ffffff",
                        letterSpacing: "-0.03em",
                        lineHeight: 1.15,
                        marginBottom: "8px",
                      }}
                    >
                      {slab.title}
                    </h3>

                    <div
                      style={{
                        fontSize: "13px",
                        fontFamily: "var(--font-mono)",
                        color: "var(--text-secondary)",
                        marginBottom: "18px",
                      }}
                    >
                      {slab.subtitle}
                    </div>

                    <p
                      style={{
                        fontSize: "14.5px",
                        color: "rgba(255, 255, 255, 0.78)",
                        lineHeight: 1.65,
                        maxWidth: "580px",
                        marginBottom: "28px",
                      }}
                    >
                      {slab.description}
                    </p>

                    {/* Interactive feature pills */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: "8px",
                        marginBottom: "32px",
                      }}
                    >
                      {slab.pills.map((pill, pIdx) => (
                        <span
                          key={pIdx}
                          style={{
                            padding: "6px 12px",
                            borderRadius: "var(--radius-full)",
                            background: "rgba(255, 255, 255, 0.06)",
                            border: "1px solid rgba(255, 255, 255, 0.12)",
                            fontSize: "12px",
                            fontFamily: "var(--font-mono)",
                            color: "#ffffff",
                          }}
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Direct Link CTA */}
                  <div>
                    <Link
                      href={slab.link}
                      className="btn-tactile"
                      style={{
                        padding: "11px 24px",
                        background: "#ffffff",
                        color: "#000000",
                        fontSize: "13px",
                        fontWeight: 600,
                        textDecoration: "none",
                        display: "inline-flex",
                      }}
                    >
                      <span>{slab.cta}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .slabs-wrapper {
            flex-direction: column !important;
            min-height: auto !important;
          }
          .slabs-wrapper > div {
            min-height: 220px !important;
            flex: none !important;
          }
        }
      `}</style>
    </div>
  );
}
