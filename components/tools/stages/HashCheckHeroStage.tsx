"use client";

import { useState, useEffect } from "react";
import { ShieldCheck, CheckCircle2, XCircle, Copy, Check, Hash, FileCode } from "lucide-react";

export function HashCheckHeroStage() {
  const [inputText, setInputText] = useState("Notchly-v2.4.0-universal.dmg");
  const [sha256, setSha256] = useState("");
  const [expectedHash, setExpectedHash] = useState("");
  const [copied, setCopied] = useState<string | null>(null);

  useEffect(() => {
    async function calculateHashes() {
      const encoder = new TextEncoder();
      const data = encoder.encode(inputText);
      const hashBuffer = await crypto.subtle.digest("SHA-256", data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
      setSha256(hashHex);
    }
    calculateHashes();
  }, [inputText]);

  const isMatch = expectedHash.trim().toLowerCase() === sha256.toLowerCase();

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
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
              HashCheck — Cryptographic Checksum Verifier (CryptoKit)
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent-emerald)" }}>
            <ShieldCheck size={14} />
            <span>Air-Gapped Offline Engine</span>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "18px" }}>
          {/* Input text / File simulator */}
          <div>
            <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
              PAYLOAD TO HASH (TEXT OR SIMULATED FILE):
            </label>
            <div style={{ position: "relative" }}>
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type or paste filename, string, or release bundle..."
                style={{
                  width: "100%",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "8px",
                  padding: "12px 14px",
                  color: "#ffffff",
                  fontSize: "0.85rem",
                  fontFamily: "var(--font-mono)",
                  outline: "none",
                }}
              />
            </div>
          </div>

          {/* Computed Hashes */}
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                background: "rgba(255, 255, 255, 0.02)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "8px",
                padding: "12px 14px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                <span style={{ fontSize: "0.72rem", fontFamily: "var(--font-mono)", color: "var(--accent-cyan)", fontWeight: 700 }}>
                  SHA-256 CHECKSUM
                </span>
                <button
                  onClick={() => handleCopy(sha256, "sha256")}
                  style={{
                    background: "none",
                    border: "none",
                    color: "rgba(255, 255, 255, 0.6)",
                    cursor: "pointer",
                    fontSize: "0.72rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                  }}
                >
                  {copied === "sha256" ? <Check size={12} color="var(--accent-emerald)" /> : <Copy size={12} />}
                  <span>{copied === "sha256" ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <div
                style={{
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.82rem",
                  color: "#ffffff",
                  wordBreak: "break-all",
                  lineHeight: 1.4,
                }}
              >
                {sha256}
              </div>
            </div>
          </div>

          {/* Checksum Verifier Comparison */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderRadius: "8px",
              padding: "14px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
              <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "#ffffff" }}>
                Verify Against Expected Hash
              </span>
              <button
                onClick={() => setExpectedHash(sha256)}
                style={{
                  background: "rgba(255, 255, 255, 0.06)",
                  border: "none",
                  color: "#38bdf8",
                  padding: "2px 8px",
                  borderRadius: "4px",
                  fontSize: "0.7rem",
                  cursor: "pointer",
                }}
              >
                Autofill Match
              </button>
            </div>

            <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
              <input
                type="text"
                value={expectedHash}
                onChange={(e) => setExpectedHash(e.target.value)}
                placeholder="Paste expected release checksum to verify integrity..."
                style={{
                  flex: 1,
                  background: "rgba(0, 0, 0, 0.3)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "6px",
                  padding: "10px 12px",
                  color: "#ffffff",
                  fontSize: "0.78rem",
                  fontFamily: "var(--font-mono)",
                  outline: "none",
                }}
              />
              {expectedHash && (
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    background: isMatch ? "rgba(16, 185, 129, 0.15)" : "rgba(239, 68, 68, 0.15)",
                    border: `1px solid ${isMatch ? "rgba(16, 185, 129, 0.4)" : "rgba(239, 68, 68, 0.4)"}`,
                    color: isMatch ? "var(--accent-emerald)" : "#f87171",
                  }}
                >
                  {isMatch ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                  <span>{isMatch ? "MATCH VERIFIED" : "HASH MISMATCH"}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
