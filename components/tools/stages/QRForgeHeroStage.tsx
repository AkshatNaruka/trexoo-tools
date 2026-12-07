"use client";

import { useState } from "react";
import { QrCode, Download, ShieldCheck, Sparkles, Copy, Check } from "lucide-react";

export function QRForgeHeroStage() {
  const [content, setContent] = useState("https://mac.everytools.top");
  const [color, setColor] = useState("#38bdf8");
  const [copied, setCopied] = useState(false);

  return (
    <div
      style={{
        position: "relative",
        maxWidth: "960px",
        margin: "0 auto",
        width: "100%",
        fontFamily: "var(--font-sans)",
      }}
    >
      <div
        style={{
          background: "#08080a",
          borderRadius: "18px",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "0 30px 80px -20px rgba(0, 0, 0, 0.95)",
          overflow: "hidden",
        }}
      >
        {/* Titlebar */}
        <div
          style={{
            height: "38px",
            background: "rgba(18, 18, 22, 0.98)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ff5f56" }} />
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ffbd2e" }} />
            <div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#27c93f" }} />
            <span style={{ fontSize: "12px", fontWeight: 600, color: "rgba(255, 255, 255, 0.7)", marginLeft: "8px" }}>
              QRForge — Offline Vector QR Code Generator (CoreImage)
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent-cyan)" }}>
            <QrCode size={14} />
            <span>Zero Third-Party Redirects</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
          <div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
                QR CONTENT / URL / TEXT:
              </label>
              <input
                type="text"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="https://..."
                style={{
                  width: "100%",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  color: "#ffffff",
                  fontSize: "0.95rem",
                  fontFamily: "var(--font-mono)",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
                COLOR THEME:
              </label>
              <div style={{ display: "flex", gap: "8px" }}>
                {[
                  { label: "Cyan", hex: "#38bdf8" },
                  { label: "Emerald", hex: "#10b981" },
                  { label: "Purple", hex: "#c084fc" },
                  { label: "Pure White", hex: "#ffffff" },
                ].map((c) => (
                  <button
                    key={c.hex}
                    onClick={() => setColor(c.hex)}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "6px",
                      border: `1px solid ${color === c.hex ? c.hex : "rgba(255, 255, 255, 0.1)"}`,
                      background: color === c.hex ? "rgba(255, 255, 255, 0.1)" : "transparent",
                      color: c.hex,
                      fontSize: "0.78rem",
                      fontWeight: 600,
                      cursor: "pointer",
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
              Generated directly via Apple CoreImage `CIQRCodeGenerator`. Vector SVG & 300 DPI PNG exports with zero expiration and no tracking middleware.
            </div>
          </div>

          {/* QR Canvas Simulator */}
          <div
            style={{
              background: "#050508",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "12px",
              padding: "24px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "14px",
            }}
          >
            {/* Visual SVG QR */}
            <div
              style={{
                width: "140px",
                height: "140px",
                padding: "10px",
                background: "#ffffff",
                borderRadius: "10px",
                display: "grid",
                gridTemplateColumns: "repeat(5, 1fr)",
                gap: "3px",
              }}
            >
              {/* Corner 1 */}
              <div style={{ gridColumn: "span 2", gridRow: "span 2", background: color, borderRadius: "2px" }} />
              <div style={{ background: "#111" }} />
              {/* Corner 2 */}
              <div style={{ gridColumn: "span 2", gridRow: "span 2", background: color, borderRadius: "2px" }} />
              <div style={{ background: color }} />
              <div style={{ background: "#222" }} />
              <div style={{ background: color }} />
              {/* Corner 3 */}
              <div style={{ gridColumn: "span 2", gridRow: "span 2", background: color, borderRadius: "2px" }} />
              <div style={{ background: "#111" }} />
              <div style={{ background: color }} />
              <div style={{ background: "#333" }} />
            </div>

            <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "rgba(255, 255, 255, 0.6)" }}>
              Static Direct Vector (Never Expires)
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
