"use client";

import { useState } from "react";
import { Terminal, Copy, Check } from "lucide-react";

interface InstallCommandSnippetProps {
  command?: string;
}

export function InstallCommandSnippet({
  command = "curl -fsSL https://mac.everytools.top/install.sh | bash -s jsonlens",
}: InstallCommandSnippetProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="x-card"
      style={{
        padding: "20px 24px",
        textAlign: "left",
        marginBottom: "32px",
        background: "#080808",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "14px",
          borderBottom: "1px solid var(--border)",
          paddingBottom: "10px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Terminal size={14} color="#ffffff" />
          <span
            style={{
              fontSize: "0.75rem",
              color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
              letterSpacing: "0.05em",
            }}
          >
            GATEKEEPER QUARANTINE BYPASS PIPELINE
          </span>
        </div>

        <button
          onClick={handleCopy}
          aria-label="Copy terminal install command"
          style={{
            background: "transparent",
            border: "1px solid var(--border)",
            borderRadius: "4px",
            color: copied ? "var(--accent-emerald)" : "var(--text-muted)",
            fontSize: "0.75rem",
            fontFamily: "var(--font-mono)",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "4px 10px",
            transition: "all 0.15s ease",
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? "COPIED" : "COPY SCRIPT"}</span>
        </button>
      </div>

      <pre
        style={{
          margin: 0,
          color: "#e5e5e5",
          fontFamily: "var(--font-mono)",
          fontSize: "0.85rem",
          lineHeight: 1.6,
          overflowX: "auto",
        }}
      >
        <span style={{ color: "#666666" }}># 1. Direct one-line installation & verification:</span>
        {"\n"}
        <span style={{ color: "#ffffff", fontWeight: 600 }}>{command}</span>
        {"\n\n"}
        <span style={{ color: "#666666" }}># 2. Automated extended-attribute sanitization performed locally:</span>
        {"\n"}
        <span style={{ color: "var(--text-secondary)" }}>xattr -dr com.apple.quarantine /Applications/JSONLens.app</span>
        {"\n"}
        <span style={{ color: "var(--text-secondary)" }}>xattr -cr /Applications/JSONLens.app</span>
        {"\n"}
        <span style={{ color: "var(--text-secondary)" }}>codesign --force --deep --sign - /Applications/JSONLens.app</span>
        {"\n"}
        <span style={{ color: "var(--text-secondary)" }}>open /Applications/JSONLens.app</span>
      </pre>
    </div>
  );
}
