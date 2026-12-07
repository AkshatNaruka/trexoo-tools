"use client";

import { useState } from "react";
import { Sliders, Sparkles, ShieldCheck, ArrowRight, Download, Image as ImageIcon } from "lucide-react";

export function ImageShrinkHeroStage() {
  const [quality, setQuality] = useState(75);
  const [format, setFormat] = useState<"webp" | "jpeg" | "png">("webp");

  const originalSizeMB = 4.8;
  const factor = format === "webp" ? 0.12 : format === "jpeg" ? 0.22 : 0.45;
  const compressedSizeMB = (originalSizeMB * factor * (quality / 100)).toFixed(2);
  const percentSaved = Math.round((1 - parseFloat(compressedSizeMB) / originalSizeMB) * 100);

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
              ImageShrink — Hardware-Accelerated Batch Compressor (vImage)
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent-emerald)" }}>
            <ShieldCheck size={14} />
            <span>100% Local (Never Uploaded)</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
          {/* Visual Before / After Representation */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              borderRadius: "12px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                <div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>ORIGINAL RAW</div>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "rgba(255, 255, 255, 0.6)" }}>{originalSizeMB} MB</div>
                </div>
                <ArrowRight size={20} color="var(--accent-cyan)" style={{ marginTop: "10px" }} />
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--accent-emerald)", fontFamily: "var(--font-mono)" }}>COMPRESSED ({format.toUpperCase()})</div>
                  <div style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--accent-emerald)" }}>{compressedSizeMB} MB</div>
                </div>
              </div>

              {/* Graphical Visualizer */}
              <div
                style={{
                  height: "160px",
                  borderRadius: "10px",
                  background: "radial-gradient(ellipse at center, rgba(56, 189, 248, 0.12), transparent 70%), #050508",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <ImageIcon size={36} color="var(--accent-cyan)" />
                <span style={{ fontSize: "0.8rem", color: "rgba(255, 255, 255, 0.7)" }}>
                  hero_screenshot_4k.png
                </span>
                <span style={{ fontSize: "0.72rem", color: "var(--accent-emerald)", fontFamily: "var(--font-mono)", fontWeight: 700 }}>
                  ⚡ Saved {percentSaved}% with zero perceived visual loss
                </span>
              </div>
            </div>

            <div style={{ marginTop: "16px", fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
              Engine: Apple Accelerate framework vImage Lanczos3 sub-sampling
            </div>
          </div>

          {/* Sliders & Format Switcher */}
          <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "8px" }}>
                TARGET FORMAT:
              </label>
              <div style={{ display: "flex", gap: "8px" }}>
                {(["webp", "jpeg", "png"] as const).map((fmt) => (
                  <button
                    key={fmt}
                    onClick={() => setFormat(fmt)}
                    style={{
                      flex: 1,
                      padding: "8px",
                      borderRadius: "6px",
                      border: `1px solid ${format === fmt ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.1)"}`,
                      background: format === fmt ? "rgba(56, 189, 248, 0.15)" : "rgba(255, 255, 255, 0.02)",
                      color: format === fmt ? "#ffffff" : "rgba(255, 255, 255, 0.6)",
                      fontWeight: 600,
                      fontSize: "0.8rem",
                      cursor: "pointer",
                      textTransform: "uppercase",
                    }}
                  >
                    {fmt}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
                <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                  QUALITY LEVEL:
                </span>
                <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "#ffffff", fontFamily: "var(--font-mono)" }}>
                  {quality}%
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="95"
                value={quality}
                onChange={(e) => setQuality(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: "var(--accent-cyan)", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginTop: "4px" }}>
                <span>Max Compression</span>
                <span>Balanced (75%)</span>
                <span>Lossless Quality</span>
              </div>
            </div>

            <div
              style={{
                background: "rgba(16, 185, 129, 0.08)",
                border: "1px solid rgba(16, 185, 129, 0.2)",
                borderRadius: "8px",
                padding: "12px",
                display: "flex",
                alignItems: "center",
                gap: "10px",
              }}
            >
              <Sparkles size={16} color="var(--accent-emerald)" />
              <div style={{ fontSize: "0.75rem", color: "var(--accent-emerald)", lineHeight: 1.4 }}>
                Instant batch drag-and-drop: Process 500 images in under 4 seconds on Apple Silicon.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
