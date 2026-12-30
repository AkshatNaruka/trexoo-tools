"use client";

import { useEffect, useRef, useState } from "react";
import { Shield, Lock, Zap, Cpu } from "lucide-react";

export function ScrollLightingManifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [litProgress, setLitProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      // Start when element is 75% down the screen, finish when it reaches 25% from the top
      const start = windowHeight * 0.85;
      const end = windowHeight * 0.2;

      const progress = Math.min(Math.max((start - rect.top) / (start - end), 0), 1);
      setLitProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const statement =
    "We believe software should belong to you. No recurring rent. No hidden cloud telemetry. No invasive accounts. Just surgical native engineering built for speed, privacy, and sovereignty.";

  const words = statement.split(" ");
  const litWordCount = Math.floor(litProgress * words.length);

  return (
    <section
      ref={containerRef}
      id="manifesto"
      style={{
        padding: "120px 0",
        background: "#000000",
        position: "relative",
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
      }}
    >
      <div className="container" style={{ textAlign: "center", maxWidth: "920px" }}>
        {/* Eyebrow */}
        <div
          className="badge"
          style={{
            marginBottom: "32px",
            background: "rgba(255, 255, 255, 0.04)",
            borderColor: "rgba(255, 255, 255, 0.12)",
          }}
        >
          <span>THE TREXOO COVENANT</span>
        </div>

        {/* Lighting Headline Statement */}
        <h2
          style={{
            fontSize: "clamp(2rem, 4.4vw, 3.4rem)",
            fontWeight: 700,
            lineHeight: 1.22,
            letterSpacing: "-0.035em",
            marginBottom: "48px",
          }}
        >
          {words.map((word, idx) => {
            const isLit = idx <= litWordCount;
            return (
              <span
                key={idx}
                style={{
                  color: isLit ? "#ffffff" : "rgba(255, 255, 255, 0.16)",
                  transition: "color 0.22s ease",
                  display: "inline-block",
                  marginRight: "0.28em",
                }}
              >
                {word}
              </span>
            );
          })}
        </h2>

        {/* 4 Sovereign Pillars (Lightweight, tactile, non-boxy) */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "24px",
            textAlign: "left",
            marginTop: "64px",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            paddingTop: "40px",
          }}
        >
          <div>
            <div style={{ color: "#ffffff", display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <Zap size={16} />
              <h3 style={{ fontSize: "14px", fontWeight: 700 }}>Own Forever</h3>
            </div>
            <p style={{ fontSize: "12.5px", color: "var(--text-muted)", lineHeight: 1.6, margin: 0 }}>
              Pay once and keep your apps forever. Zero subscriptions, zero renewal fees.
            </p>
          </div>

          <div>
            <div style={{ color: "#ffffff", display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <Lock size={16} />
              <h3 style={{ fontSize: "14px", fontWeight: 700 }}>100% Private</h3>
            </div>
            <p style={{ fontSize: "12.5px", color: "var(--text-muted)", lineHeight: 1.6, margin: 0 }}>
              Zero data sent to cloud servers. All your files and personal documents stay on your Mac.
            </p>
          </div>

          <div>
            <div style={{ color: "#ffffff", display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <Cpu size={16} />
              <h3 style={{ fontSize: "14px", fontWeight: 700 }}>Super Fast</h3>
            </div>
            <p style={{ fontSize: "12.5px", color: "var(--text-muted)", lineHeight: 1.6, margin: 0 }}>
              Native Swift apps for macOS. Most run on Apple silicon and Intel; CaptionWala and GlowCue need Apple silicon.
            </p>
          </div>

          <div>
            <div style={{ color: "#ffffff", display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <Shield size={16} />
              <h3 style={{ fontSize: "14px", fontWeight: 700 }}>Works Offline</h3>
            </div>
            <p style={{ fontSize: "12.5px", color: "var(--text-muted)", lineHeight: 1.6, margin: 0 }}>
              Instant lifetime license activation. Works anytime, anywhere, even without Wi-Fi.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
