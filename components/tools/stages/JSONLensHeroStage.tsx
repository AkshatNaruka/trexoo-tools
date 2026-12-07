"use client";

import { useState } from "react";
import { Code, Check, Copy, Sparkles, AlertCircle, FileCheck, Eye } from "lucide-react";

const SAMPLE_JSON = `{
  "store": {
    "name": "Trexoo Software",
    "version": "2.4.0",
    "offline_ready": true,
    "packages": [
      { "id": "p_portpilot", "title": "PortPilot", "price": 9.99, "status": "active" },
      { "id": "p_spaceex", "title": "SpaceEX", "price": 14.99, "status": "active" },
      { "id": "p_jsonlens", "title": "JSONLens", "price": 4.99, "status": "active" }
    ],
    "telemetry": null
  }
}`;

export function JSONLensHeroStage() {
  const [input, setInput] = useState(SAMPLE_JSON);
  const [viewMode, setViewMode] = useState<"tree" | "formatted" | "compact">("formatted");
  const [copied, setCopied] = useState(false);

  let parsed: any = null;
  let error: string | null = null;

  try {
    parsed = JSON.parse(input);
  } catch (err: any) {
    error = err.message || "Invalid JSON syntax";
  }

  const handleFormat = (indent: number) => {
    try {
      const obj = JSON.parse(input);
      setInput(JSON.stringify(obj, null, indent));
    } catch (e) {}
  };

  const handleMinify = () => {
    try {
      const obj = JSON.parse(input);
      setInput(JSON.stringify(obj));
    } catch (e) {}
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(input);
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
        {/* macOS Titlebar */}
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
              JSONLens — payload.json (Air-Gapped In-Memory)
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <button
              onClick={() => handleFormat(2)}
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: "#ffffff",
                padding: "3px 8px",
                borderRadius: "4px",
                fontSize: "11px",
                cursor: "pointer",
              }}
            >
              2-Space
            </button>
            <button
              onClick={handleMinify}
              style={{
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                color: "#ffffff",
                padding: "3px 8px",
                borderRadius: "4px",
                fontSize: "11px",
                cursor: "pointer",
              }}
            >
              Minify
            </button>
            <button
              onClick={handleCopy}
              style={{
                background: "rgba(56, 189, 248, 0.15)",
                border: "1px solid rgba(56, 189, 248, 0.3)",
                color: "#38bdf8",
                padding: "3px 8px",
                borderRadius: "4px",
                fontSize: "11px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              {copied ? <Check size={11} /> : <Copy size={11} />}
              <span>{copied ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        {/* Editor Area */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "360px" }}>
          {/* Left Column: Editable Raw JSON */}
          <div
            style={{
              padding: "16px",
              background: "#050508",
              borderRight: "1px solid rgba(255, 255, 255, 0.08)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "8px" }}>
              // RAW JSON INPUT (TYPE OR PASTE):
            </div>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                width: "100%",
                flex: 1,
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

          {/* Right Column: Visual Inspector & Tree */}
          <div
            style={{
              padding: "16px",
              background: "rgba(255, 255, 255, 0.015)",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                // LIVE PARSER & VALIDATOR:
              </div>
              {error ? (
                <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "#f87171", fontSize: "0.75rem" }}>
                  <AlertCircle size={13} />
                  <span>Invalid Syntax</span>
                </div>
              ) : (
                <div style={{ display: "flex", alignItems: "center", gap: "4px", color: "var(--accent-emerald)", fontSize: "0.75rem" }}>
                  <FileCheck size={13} />
                  <span>Valid JSON</span>
                </div>
              )}
            </div>

            {error ? (
              <div
                style={{
                  padding: "14px",
                  background: "rgba(239, 68, 68, 0.1)",
                  border: "1px solid rgba(239, 68, 68, 0.3)",
                  borderRadius: "8px",
                  color: "#fca5a5",
                  fontSize: "0.78rem",
                  fontFamily: "var(--font-mono)",
                  lineHeight: 1.4,
                }}
              >
                {error}
              </div>
            ) : (
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.82rem",
                  lineHeight: 1.6,
                  color: "#38bdf8",
                  whiteSpace: "pre-wrap",
                  wordBreak: "break-all",
                }}
              >
                {JSON.stringify(parsed, null, 2)}
              </div>
            )}
          </div>
        </div>

        {/* Footer info bar */}
        <div
          style={{
            height: "28px",
            background: "#08080a",
            borderTop: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 16px",
            fontSize: "11px",
            color: "rgba(255, 255, 255, 0.5)",
            fontFamily: "var(--font-mono)",
          }}
        >
          <span>Encoding: UTF-8 | Security: Air-Gapped Local</span>
          <span style={{ color: "var(--accent-emerald)" }}>Zero Bytes Sent Online</span>
        </div>
      </div>
    </div>
  );
}
