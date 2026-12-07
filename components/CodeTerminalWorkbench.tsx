"use client";

import { useState } from "react";
import { Copy, Check, Terminal } from "lucide-react";

interface CodeSnippet {
  language: string;
  tabLabel: string;
  code: string;
}

const SNIPPETS: CodeSnippet[] = [
  {
    language: "bash",
    tabLabel: "cURL / Terminal",
    code: `# 1. Verify a lifetime Trexoo license key via REST
curl -X POST https://mac.everytools.top/api/license/verify \\
  -H "Content-Type: application/json" \\
  -d '{
    "licenseKey": "TRX-7A9B-882C-44FE",
    "productSlug": "spaceex",
    "machineFingerprint": "arm64-mac14-2"
  }'

# 2. Or install and sanitize binary directly in 1 command:
curl -fsSL https://mac.everytools.top/install.sh | bash -s spaceex`,
  },
  {
    language: "typescript",
    tabLabel: "TypeScript / Node",
    code: `import { TrexooClient } from "@trexoo/sdk";

// Initialize Trexoo Client (zero external telemetry required)
const trexoo = new TrexooClient({
  environment: "local"
});

// Validate offline activation status
const activation = await trexoo.license.validate({
  key: "TRX-7A9B-882C-44FE",
  product: "spaceex"
});

console.log("License status:", activation.valid ? "PERPETUAL_ACTIVE" : "INVALID");
console.log("Offline mode:", activation.isOfflineLocal);`,
  },
  {
    language: "python",
    tabLabel: "Python",
    code: `import os
import requests

# Validate machine license with local daemon
response = requests.post(
    "http://127.0.0.1:49152/api/v1/license/check",
    json={
        "license_key": os.getenv("TREXOO_LICENSE_KEY"),
        "app_id": "ai.trexoo.portpilot"
    },
    timeout=1.0
)

data = response.json()
assert data["status"] == "active", "License verification failed"
print(f"Verified perpetual license: {data['owner_email']}")`,
  },
];

export function CodeTerminalWorkbench() {
  const [activeTab, setActiveTab] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentSnippet = SNIPPETS[activeTab];

  const handleCopy = () => {
    navigator.clipboard.writeText(currentSnippet.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="terminal-window" style={{ width: "100%", maxWidth: "860px", margin: "0 auto" }}>
      {/* Terminal Top Chrome */}
      <div className="terminal-header">
        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <div className="traffic-lights">
            <span className="traffic-light traffic-light-red" />
            <span className="traffic-light traffic-light-yellow" />
            <span className="traffic-light traffic-light-green" />
          </div>

          {/* Language Selector Pills */}
          <div style={{ display: "flex", gap: "4px" }}>
            {SNIPPETS.map((snippet, idx) => {
              const isActive = activeTab === idx;
              return (
                <button
                  key={snippet.tabLabel}
                  onClick={() => setActiveTab(idx)}
                  style={{
                    padding: "4px 10px",
                    borderRadius: "6px",
                    border: "none",
                    background: isActive ? "rgba(255, 255, 255, 0.1)" : "transparent",
                    color: isActive ? "#ffffff" : "var(--text-muted)",
                    fontSize: "0.75rem",
                    fontFamily: "var(--font-mono)",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  {snippet.tabLabel}
                </button>
              );
            })}
          </div>
        </div>

        {/* Copy Button */}
        <button
          onClick={handleCopy}
          aria-label="Copy code"
          style={{
            background: "transparent",
            border: "1px solid rgba(255, 255, 255, 0.1)",
            borderRadius: "4px",
            color: copied ? "var(--accent-emerald)" : "var(--text-muted)",
            fontSize: "0.72rem",
            fontFamily: "var(--font-mono)",
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            padding: "3px 8px",
            transition: "all 0.15s ease",
          }}
        >
          {copied ? <Check size={12} /> : <Copy size={12} />}
          <span>{copied ? "COPIED" : "COPY"}</span>
        </button>
      </div>

      {/* Code Editor Body */}
      <div
        style={{
          padding: "20px 24px",
          background: "#060606",
          overflowX: "auto",
        }}
      >
        <pre
          style={{
            margin: 0,
            color: "#e2e8f0",
            fontFamily: "var(--font-mono)",
            fontSize: "0.82rem",
            lineHeight: 1.6,
          }}
        >
          {currentSnippet.code}
        </pre>
      </div>

      {/* Terminal Footer Indicator */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "8px 16px",
          background: "#080808",
          borderTop: "1px solid rgba(255, 255, 255, 0.05)",
          fontSize: "0.7rem",
          fontFamily: "var(--font-mono)",
          color: "var(--text-muted)",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <Terminal size={11} color="var(--accent-emerald)" />
          <span>HTTP 1.1 / TLS 1.3 • LATENCY &lt; 40MS</span>
        </span>
        <span>ZERO TELEMETRY RECORDED</span>
      </div>
    </div>
  );
}
