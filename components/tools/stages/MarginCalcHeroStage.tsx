"use client";

import { useState } from "react";
import { DollarSign, TrendingUp, Percent, ShieldCheck } from "lucide-react";

export function MarginCalcHeroStage() {
  const [cost, setCost] = useState(45);
  const [revenue, setRevenue] = useState(120);

  const profit = Math.max(0, revenue - cost);
  const marginPct = revenue > 0 ? ((profit / revenue) * 100).toFixed(1) : "0.0";
  const markupPct = cost > 0 ? ((profit / cost) * 100).toFixed(1) : "0.0";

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
              MarginCalc — Real-Time Unit Economics & Profit Engine
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent-emerald)" }}>
            <TrendingUp size={14} />
            <span>High-Precision Math</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
          <div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
                UNIT COST ($):
              </label>
              <input
                type="number"
                value={cost}
                onChange={(e) => setCost(parseFloat(e.target.value) || 0)}
                style={{
                  width: "100%",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  color: "#ffffff",
                  fontSize: "1rem",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  outline: "none",
                }}
              />
            </div>

            <div style={{ marginBottom: "20px" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
                SELLING PRICE / REVENUE ($):
              </label>
              <input
                type="number"
                value={revenue}
                onChange={(e) => setRevenue(parseFloat(e.target.value) || 0)}
                style={{
                  width: "100%",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  color: "#ffffff",
                  fontSize: "1rem",
                  fontFamily: "var(--font-mono)",
                  fontWeight: 700,
                  outline: "none",
                }}
              />
            </div>

            <div style={{ fontSize: "0.75rem", color: "var(--text-secondary)", lineHeight: 1.5 }}>
              Instant bi-directional recalculation for wholesale, SaaS margin targets, and retail pricing strategies.
            </div>
          </div>

          {/* Results Cards */}
          <div style={{ background: "rgba(255, 255, 255, 0.02)", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "18px", display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ marginBottom: "16px" }}>
                <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>GROSS PROFIT PER UNIT</div>
                <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--accent-emerald)", fontFamily: "var(--font-mono)" }}>
                  ${profit.toFixed(2)}
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <div>
                  <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>GROSS MARGIN</div>
                  <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "#38bdf8", fontFamily: "var(--font-mono)" }}>
                    {marginPct}%
                  </div>
                </div>
                <div>
                  <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>MARKUP</div>
                  <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "#2997FF", fontFamily: "var(--font-mono)" }}>
                    {markupPct}%
                  </div>
                </div>
              </div>
            </div>

            <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "rgba(255, 255, 255, 0.5)", marginTop: "14px" }}>
              Calculation: Margin = (Profit / Revenue) × 100
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
