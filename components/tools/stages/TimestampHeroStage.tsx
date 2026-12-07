"use client";

import { useState, useEffect } from "react";
import { Clock, RefreshCw, Copy, Check, Calendar } from "lucide-react";

export function TimestampHeroStage() {
  const [currentEpoch, setCurrentEpoch] = useState<number>(Math.floor(Date.now() / 1000));
  const [inputEpoch, setInputEpoch] = useState<number>(Math.floor(Date.now() / 1000));
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentEpoch(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const dateObj = new Date(inputEpoch * 1000);
  const isoString = isNaN(dateObj.getTime()) ? "Invalid Date" : dateObj.toISOString();
  const utcString = isNaN(dateObj.getTime()) ? "Invalid Date" : dateObj.toUTCString();

  const handleCopy = () => {
    navigator.clipboard.writeText(currentEpoch.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
              Timestamp — High-Precision Epoch & Timezone Engine
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent-cyan)" }}>
            <Clock size={14} />
            <span>Real-Time Quartz Sync</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "24px" }}>
          {/* Live Epoch Counter */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "4px" }}>
                CURRENT UNIX EPOCH (SECONDS)
              </div>
              <div style={{ fontSize: "2rem", fontWeight: 800, color: "var(--accent-cyan)", fontFamily: "var(--font-mono)" }}>
                {currentEpoch}
              </div>
            </div>

            <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
              <button
                onClick={handleCopy}
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                  background: "rgba(56, 189, 248, 0.15)",
                  border: "1px solid rgba(56, 189, 248, 0.3)",
                  color: "#38bdf8",
                  padding: "10px",
                  borderRadius: "8px",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {copied ? <Check size={14} /> : <Copy size={14} />}
                <span>{copied ? "Copied Timestamp" : "Copy Current"}</span>
              </button>
              <button
                onClick={() => setInputEpoch(currentEpoch)}
                style={{
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#ffffff",
                  padding: "10px",
                  borderRadius: "8px",
                  fontSize: "0.8rem",
                  cursor: "pointer",
                }}
              >
                Sync Down
              </button>
            </div>
          </div>

          {/* Converter */}
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <div>
              <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
                TIMESTAMP TO CONVERT:
              </label>
              <input
                type="number"
                value={inputEpoch}
                onChange={(e) => setInputEpoch(parseInt(e.target.value) || 0)}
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

            <div style={{ background: "rgba(255, 255, 255, 0.02)", borderRadius: "8px", border: "1px solid rgba(255, 255, 255, 0.06)", padding: "12px" }}>
              <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>ISO-8601 (UTC)</div>
              <div style={{ fontSize: "0.85rem", color: "var(--accent-emerald)", fontFamily: "var(--font-mono)", marginTop: "2px" }}>
                {isoString}
              </div>
            </div>

            <div style={{ background: "rgba(255, 255, 255, 0.02)", borderRadius: "8px", border: "1px solid rgba(255, 255, 255, 0.06)", padding: "12px" }}>
              <div style={{ fontSize: "0.68rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>UTC FORMATTED STRING</div>
              <div style={{ fontSize: "0.85rem", color: "#ffffff", fontFamily: "var(--font-mono)", marginTop: "2px" }}>
                {utcString}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
