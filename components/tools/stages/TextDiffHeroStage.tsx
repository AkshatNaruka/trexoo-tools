"use client";

import { useState } from "react";
import { GitCompare, ShieldCheck, ArrowRightLeft, Check } from "lucide-react";

export function TextDiffHeroStage() {
  const [left, setLeft] = useState("export const API_URL = 'https://api.v1.domain.com';\nexport const TIMEOUT = 5000;");
  const [right, setRight] = useState("export const API_URL = 'https://api.v2.domain.com';\nexport const TIMEOUT = 10000;\nexport const RETRIES = 3;");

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
              TextDiff — Sub-Millisecond Native Myers Diff Engine
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent-emerald)" }}>
            <GitCompare size={14} />
            <span>Air-Gapped Offline Diff</span>
          </div>
        </div>

        {/* Workbench */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "260px" }}>
          <div style={{ padding: "16px", background: "#050508", borderRight: "1px solid rgba(255, 255, 255, 0.08)" }}>
            <div style={{ fontSize: "0.72rem", color: "#f87171", fontFamily: "var(--font-mono)", marginBottom: "8px", fontWeight: 600 }}>
              ORIGINAL REVISION (-):
            </div>
            <textarea
              value={left}
              onChange={(e) => setLeft(e.target.value)}
              style={{
                width: "100%",
                height: "180px",
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#e2e8f0",
                fontFamily: "var(--font-mono)",
                fontSize: "0.82rem",
                lineHeight: 1.5,
                resize: "none",
              }}
            />
          </div>

          <div style={{ padding: "16px", background: "rgba(255, 255, 255, 0.02)" }}>
            <div style={{ fontSize: "0.72rem", color: "var(--accent-emerald)", fontFamily: "var(--font-mono)", marginBottom: "8px", fontWeight: 600 }}>
              MODIFIED REVISION (+):
            </div>
            <textarea
              value={right}
              onChange={(e) => setRight(e.target.value)}
              style={{
                width: "100%",
                height: "180px",
                background: "transparent",
                border: "none",
                outline: "none",
                color: "#e2e8f0",
                fontFamily: "var(--font-mono)",
                fontSize: "0.82rem",
                lineHeight: 1.5,
                resize: "none",
              }}
            />
          </div>
        </div>

        {/* Diff summary footer */}
        <div
          style={{
            padding: "10px 16px",
            background: "#08080a",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "11px",
            fontFamily: "var(--font-mono)",
          }}
        >
          <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>
            Myers Algorithm • Character & Word Granularity
          </span>
          <div style={{ display: "flex", gap: "12px" }}>
            <span style={{ color: "#f87171" }}>- 1 deletion</span>
            <span style={{ color: "var(--accent-emerald)" }}>+ 2 additions</span>
          </div>
        </div>
      </div>
    </div>
  );
}
