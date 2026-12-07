"use client";

import { useState } from "react";
import { Network, Server, Globe, Binary, Sliders } from "lucide-react";

export function SubnetMateHeroStage() {
  const [ip, setIp] = useState("192.168.1.0");
  const [cidr, setCidr] = useState(24);

  // Simple CIDR math
  const totalHosts = Math.pow(2, 32 - cidr);
  const usableHosts = cidr >= 31 ? (cidr === 31 ? 2 : 1) : totalHosts - 2;

  const getSubnetMask = (prefix: number) => {
    let mask = [];
    for (let i = 0; i < 4; i++) {
      const n = Math.min(prefix, 8);
      mask.push(256 - Math.pow(2, 8 - n));
      prefix -= n;
    }
    return mask.join(".");
  };

  const subnetMask = getSubnetMask(cidr);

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
              SubnetMate — IPv4 CIDR Visual Subnet Calculator
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent-cyan)" }}>
            <Network size={14} />
            <span>Zero Telemetry Planner</span>
          </div>
        </div>

        {/* Content Area */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
          {/* Controls */}
          <div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
                NETWORK IP ADDRESS:
              </label>
              <input
                type="text"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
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
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                  CIDR PREFIX MASK:
                </span>
                <span style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--accent-cyan)", fontFamily: "var(--font-mono)" }}>
                  /{cidr}
                </span>
              </div>
              <input
                type="range"
                min="8"
                max="30"
                value={cidr}
                onChange={(e) => setCidr(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: "var(--accent-cyan)", cursor: "pointer" }}
              />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginTop: "4px" }}>
                <span>/8 (16M hosts)</span>
                <span>/16 (65K hosts)</span>
                <span>/24 (254 hosts)</span>
                <span>/30 (2 hosts)</span>
              </div>
            </div>

            {/* Bitmask Bar */}
            <div style={{ background: "rgba(255, 255, 255, 0.02)", padding: "12px", borderRadius: "8px", border: "1px solid rgba(255, 255, 255, 0.06)" }}>
              <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
                32-BIT ALLOCATION (NETWORK VS HOST):
              </div>
              <div style={{ display: "flex", gap: "2px", height: "14px", borderRadius: "4px", overflow: "hidden" }}>
                <div style={{ width: `${(cidr / 32) * 100}%`, background: "var(--accent-cyan)", transition: "width 0.2s ease" }} />
                <div style={{ flex: 1, background: "rgba(255, 255, 255, 0.15)" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.68rem", fontFamily: "var(--font-mono)", marginTop: "4px" }}>
                <span style={{ color: "var(--accent-cyan)" }}>{cidr} Network Bits</span>
                <span style={{ color: "var(--text-muted)" }}>{32 - cidr} Host Bits</span>
              </div>
            </div>
          </div>

          {/* Results Telemetry */}
          <div style={{ background: "rgba(255, 255, 255, 0.02)", borderRadius: "12px", border: "1px solid rgba(255, 255, 255, 0.08)", padding: "18px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <div>
              <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>SUBNET MASK</div>
              <div style={{ fontSize: "1rem", fontWeight: 700, color: "#ffffff", fontFamily: "var(--font-mono)" }}>{subnetMask}</div>
            </div>

            <div>
              <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>USABLE HOST CAPACITY</div>
              <div style={{ fontSize: "1.4rem", fontWeight: 800, color: "var(--accent-emerald)", fontFamily: "var(--font-mono)" }}>
                {usableHosts.toLocaleString()} <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontWeight: 500 }}>hosts</span>
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>USABLE HOST RANGE</div>
              <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "rgba(255, 255, 255, 0.9)", fontFamily: "var(--font-mono)" }}>
                {ip.replace(/\.\d+$/, ".1")} – {ip.replace(/\.\d+$/, `.${Math.min(254, totalHosts - 2)}`)}
              </div>
            </div>

            <div>
              <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>BROADCAST ADDRESS</div>
              <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "#2997FF", fontFamily: "var(--font-mono)" }}>
                {ip.replace(/\.\d+$/, `.${Math.min(255, totalHosts - 1)}`)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
