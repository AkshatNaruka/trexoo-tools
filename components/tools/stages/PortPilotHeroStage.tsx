"use client";

import { useState } from "react";
import { Terminal, Shield, Zap, Search, XCircle, RefreshCw, Radio } from "lucide-react";

interface PortProcess {
  pid: number;
  name: string;
  port: number;
  protocol: string;
  user: string;
  memory: string;
  status: "LISTEN" | "ESTABLISHED";
}

const INITIAL_PROCESSES: PortProcess[] = [
  { pid: 4921, name: "node (next-dev)", port: 3000, protocol: "TCP", user: "dev", memory: "142 MB", status: "LISTEN" },
  { pid: 8812, name: "postgres", port: 5432, protocol: "TCP", user: "postgres", memory: "64 MB", status: "LISTEN" },
  { pid: 14209, name: "python3 (uvicorn)", port: 8000, protocol: "TCP", user: "dev", memory: "98 MB", status: "LISTEN" },
  { pid: 21940, name: "redis-server", port: 6379, protocol: "TCP", user: "redis", memory: "28 MB", status: "LISTEN" },
  { pid: 31084, name: "docker-proxy", port: 8080, protocol: "TCP", user: "root", memory: "35 MB", status: "LISTEN" },
];

export function PortPilotHeroStage() {
  const [processes, setProcesses] = useState<PortProcess[]>(INITIAL_PROCESSES);
  const [search, setSearch] = useState("");
  const [log, setLog] = useState<string>("Ready. Monitoring localhost sockets via native libproc.");
  const [isScanning, setIsScanning] = useState(false);

  const handleKill = (pid: number, port: number, name: string) => {
    setProcesses((prev) => prev.filter((p) => p.pid !== pid));
    setLog(`[SIGKILL] Process ${name} (PID ${pid}) terminated. Port :${port} freed instantly.`);
  };

  const handleReset = () => {
    setIsScanning(true);
    setLog("Scanning all active TCP/UDP sockets...");
    setTimeout(() => {
      setProcesses(INITIAL_PROCESSES);
      setIsScanning(false);
      setLog("Socket refresh complete. 5 active listeners detected.");
    }, 400);
  };

  const filtered = processes.filter(
    (p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.port.toString().includes(search) ||
      p.pid.toString().includes(search)
  );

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
      {/* MacBook Hardware Enclosure */}
      <div
        style={{
          background: "#0a0a0c",
          borderRadius: "20px 20px 6px 6px",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          padding: "8px 8px 0 8px",
          boxShadow:
            "0 30px 80px -20px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(255, 255, 255, 0.06)",
          overflow: "hidden",
        }}
      >
        {/* macOS Menu Bar */}
        <div
          style={{
            height: "30px",
            background: "rgba(18, 18, 22, 0.98)",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            borderRadius: "14px 14px 0 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 14px",
            fontSize: "11px",
            color: "rgba(255, 255, 255, 0.7)",
          }}
        >
          {/* Left Menubar Items */}
          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <span style={{ color: "#ffffff", fontWeight: 700, fontSize: "12px" }}></span>
            <span style={{ color: "#ffffff", fontWeight: 600 }}>PortPilot</span>
            <span style={{ color: "rgba(255, 255, 255, 0.4)" }}>File</span>
            <span style={{ color: "rgba(255, 255, 255, 0.4)" }}>Sockets</span>
            <span style={{ color: "rgba(255, 255, 255, 0.4)" }}>View</span>
            <span style={{ color: "rgba(255, 255, 255, 0.4)" }}>Window</span>
          </div>

          {/* Right Menubar Status Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {/* Active PortPilot Menu Bar Status Icon (Highlighted) */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "5px",
                padding: "2px 8px",
                background: "rgba(6, 182, 212, 0.18)",
                border: "1px solid rgba(6, 182, 212, 0.4)",
                borderRadius: "4px",
                color: "#38bdf8",
                fontWeight: 600,
                fontSize: "10.5px",
                cursor: "pointer",
              }}
            >
              <Radio size={12} className="animate-pulse" />
              <span>:{processes.length > 0 ? processes[0].port : "IDLE"}</span>
              <span style={{ fontSize: "9px", opacity: 0.8 }}>({processes.length})</span>
            </div>

            <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>AirPlay</span>
            <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>100% ⚡</span>
            <span style={{ fontFamily: "var(--font-mono)", color: "#ffffff" }}>Fri 9:41 AM</span>
          </div>
        </div>

        {/* PortPilot Active Dropdown Menu Stage */}
        <div
          style={{
            position: "relative",
            minHeight: "440px",
            background: "radial-gradient(ellipse at top right, rgba(6, 182, 212, 0.08), transparent 60%), #050507",
            padding: "20px",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
          }}
        >
          {/* Native Floating macOS Popover Window */}
          <div
            style={{
              width: "100%",
              maxWidth: "680px",
              background: "rgba(15, 15, 18, 0.95)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderRadius: "12px",
              boxShadow: "0 20px 50px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(6, 182, 212, 0.15)",
              overflow: "hidden",
            }}
          >
            {/* Popover Header */}
            <div
              style={{
                padding: "14px 18px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "12px",
                background: "rgba(255, 255, 255, 0.02)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div
                  style={{
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: processes.length > 0 ? "var(--accent-emerald)" : "#94a3b8",
                    boxShadow: processes.length > 0 ? "0 0 8px rgba(16, 185, 129, 0.6)" : "none",
                  }}
                />
                <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "#ffffff" }}>
                  Active Listening Ports
                </span>
                <span
                  style={{
                    fontSize: "0.7rem",
                    fontFamily: "var(--font-mono)",
                    background: "rgba(255, 255, 255, 0.08)",
                    padding: "2px 6px",
                    borderRadius: "4px",
                    color: "rgba(255, 255, 255, 0.7)",
                  }}
                >
                  {processes.length} ports open
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button
                  onClick={handleReset}
                  disabled={isScanning}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "5px",
                    background: "rgba(255, 255, 255, 0.06)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "rgba(255, 255, 255, 0.8)",
                    padding: "5px 10px",
                    borderRadius: "6px",
                    fontSize: "0.72rem",
                    cursor: "pointer",
                  }}
                >
                  <RefreshCw size={12} className={isScanning ? "animate-spin" : ""} />
                  <span>Rescan</span>
                </button>
              </div>
            </div>

            {/* Filter Bar */}
            <div
              style={{
                padding: "10px 18px",
                borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
                display: "flex",
                alignItems: "center",
                gap: "10px",
                background: "rgba(0, 0, 0, 0.2)",
              }}
            >
              <Search size={14} color="rgba(255, 255, 255, 0.4)" />
              <input
                type="text"
                placeholder="Filter by port (3000), PID (4921), or name (node)..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{
                  width: "100%",
                  background: "transparent",
                  border: "none",
                  outline: "none",
                  color: "#ffffff",
                  fontSize: "0.8rem",
                  fontFamily: "var(--font-mono)",
                }}
              />
              {search && (
                <button
                  onClick={() => setSearch("")}
                  style={{ background: "none", border: "none", color: "rgba(255, 255, 255, 0.5)", cursor: "pointer" }}
                >
                  ✕
                </button>
              )}
            </div>

            {/* Ports Table */}
            <div style={{ maxHeight: "240px", overflowY: "auto" }}>
              {filtered.length === 0 ? (
                <div style={{ padding: "40px", textAlign: "center", color: "rgba(255, 255, 255, 0.4)", fontSize: "0.85rem" }}>
                  No listening sockets matching search.
                </div>
              ) : (
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.78rem" }}>
                  <thead>
                    <tr style={{ color: "rgba(255, 255, 255, 0.4)", borderBottom: "1px solid rgba(255, 255, 255, 0.06)", textAlign: "left" }}>
                      <th style={{ padding: "8px 18px", fontWeight: 500 }}>PORT</th>
                      <th style={{ padding: "8px 12px", fontWeight: 500 }}>PROCESS</th>
                      <th style={{ padding: "8px 12px", fontWeight: 500 }}>PID</th>
                      <th style={{ padding: "8px 12px", fontWeight: 500 }}>RAM</th>
                      <th style={{ padding: "8px 18px", textAlign: "right", fontWeight: 500 }}>ACTION</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((proc) => (
                      <tr
                        key={proc.pid}
                        style={{
                          borderBottom: "1px solid rgba(255, 255, 255, 0.04)",
                          transition: "background 0.15s ease",
                        }}
                      >
                        <td style={{ padding: "10px 18px", fontFamily: "var(--font-mono)", fontWeight: 700, color: "#38bdf8" }}>
                          :{proc.port}
                        </td>
                        <td style={{ padding: "10px 12px", color: "#ffffff", fontWeight: 600 }}>
                          {proc.name}
                        </td>
                        <td style={{ padding: "10px 12px", fontFamily: "var(--font-mono)", color: "rgba(255, 255, 255, 0.6)" }}>
                          {proc.pid}
                        </td>
                        <td style={{ padding: "10px 12px", fontFamily: "var(--font-mono)", color: "rgba(255, 255, 255, 0.5)" }}>
                          {proc.memory}
                        </td>
                        <td style={{ padding: "10px 18px", textAlign: "right" }}>
                          <button
                            onClick={() => handleKill(proc.pid, proc.port, proc.name)}
                            style={{
                              background: "rgba(239, 68, 68, 0.12)",
                              border: "1px solid rgba(239, 68, 68, 0.3)",
                              color: "#f87171",
                              padding: "4px 10px",
                              borderRadius: "6px",
                              fontSize: "0.72rem",
                              fontWeight: 600,
                              cursor: "pointer",
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "4px",
                            }}
                          >
                            <XCircle size={12} />
                            <span>Kill (9)</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            {/* Terminal Live Telemetry Footer */}
            <div
              style={{
                padding: "10px 18px",
                background: "#08080a",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.72rem",
                fontFamily: "var(--font-mono)",
                color: "var(--accent-emerald)",
              }}
            >
              <Terminal size={12} color="var(--accent-cyan)" />
              <span style={{ color: "rgba(255, 255, 255, 0.4)" }}>syslog:</span>
              <span style={{ whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {log}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom Unibody Lip */}
        <div
          style={{
            height: "14px",
            background: "linear-gradient(180deg, #1b1b1e 0%, #0e0e11 100%)",
            borderTop: "1px solid rgba(255, 255, 255, 0.12)",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "80px",
              height: "4px",
              background: "#070709",
              borderRadius: "0 0 4px 4px",
              border: "1px solid rgba(255, 255, 255, 0.08)",
              borderTop: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
}
