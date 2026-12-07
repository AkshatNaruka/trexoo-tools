"use client";

import { useState } from "react";
import { HardDrive, Network, Maximize2, FileCode, Eye, Sliders, CheckCircle2 } from "lucide-react";

type StageMode = "spaceex" | "portpilot" | "notchly" | "jsonlens";

export function InteractiveStage() {
  const [mode, setMode] = useState<StageMode>("spaceex");
  const [viewType, setViewType] = useState<"screen" | "interactive">("screen");
  const [killedPorts, setKilledPorts] = useState<number[]>([]);
  const [cleanedSpace, setCleanedSpace] = useState<string[]>([]);
  const [notchExpanded, setNotchExpanded] = useState(false);

  const toggleKillPort = (port: number) => {
    if (killedPorts.includes(port)) {
      setKilledPorts(killedPorts.filter((p) => p !== port));
    } else {
      setKilledPorts([...killedPorts, port]);
    }
  };

  const toggleCleanSpace = (id: string) => {
    if (cleanedSpace.includes(id)) {
      setCleanedSpace(cleanedSpace.filter((s) => s !== id));
    } else {
      setCleanedSpace([...cleanedSpace, id]);
    }
  };

  const toolMedia = {
    spaceex: {
      image: "/images/tools/spaceex.webp",
      title: "SpaceEX",
      badge: "DISK STORAGE CLEANER",
      tagline: "See what takes up your Mac storage in 8 visual ways and delete duplicates",
    },
    portpilot: {
      image: "/images/tools/portpilot.webp",
      title: "PortPilot",
      badge: "MENU BAR UTILITY",
      tagline: "See and close stuck background apps and network ports with one click",
    },
    notchly: {
      image: "/images/tools/notchly.webp",
      title: "Notchly",
      badge: "MACBOOK NOTCH HUB",
      tagline: "Turn your MacBook notch into a helpful hub for music, notes, and file drops",
    },
    jsonlens: {
      image: "/images/tools/jsonlens.webp",
      title: "JSONLens",
      badge: "PRIVATE FILE VIEWER",
      tagline: "Format, inspect, and clean large JSON files privately on your Mac",
    },
  };

  return (
    <div
      style={{
        position: "relative",
        maxWidth: "980px",
        margin: "0 auto",
        width: "100%",
      }}
    >
      {/* Top Selector Bar: Tool Switcher & View Switcher */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "18px",
        }}
      >
        {/* Tool Pills */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={() => setMode("spaceex")}
            className="btn-tactile"
            style={{
              padding: "7px 14px",
              background: mode === "spaceex" ? "#ffffff" : "rgba(255, 255, 255, 0.05)",
              color: mode === "spaceex" ? "#000000" : "rgba(255, 255, 255, 0.75)",
              border: mode === "spaceex" ? "1px solid #ffffff" : "1px solid rgba(255, 255, 255, 0.1)",
              fontSize: "12px",
            }}
          >
            <HardDrive size={12} />
            <span>SpaceEX</span>
          </button>

          <button
            onClick={() => setMode("portpilot")}
            className="btn-tactile"
            style={{
              padding: "7px 14px",
              background: mode === "portpilot" ? "#ffffff" : "rgba(255, 255, 255, 0.05)",
              color: mode === "portpilot" ? "#000000" : "rgba(255, 255, 255, 0.75)",
              border: mode === "portpilot" ? "1px solid #ffffff" : "1px solid rgba(255, 255, 255, 0.1)",
              fontSize: "12px",
            }}
          >
            <Network size={12} />
            <span>PortPilot</span>
          </button>

          <button
            onClick={() => setMode("notchly")}
            className="btn-tactile"
            style={{
              padding: "7px 14px",
              background: mode === "notchly" ? "#ffffff" : "rgba(255, 255, 255, 0.05)",
              color: mode === "notchly" ? "#000000" : "rgba(255, 255, 255, 0.75)",
              border: mode === "notchly" ? "1px solid #ffffff" : "1px solid rgba(255, 255, 255, 0.1)",
              fontSize: "12px",
            }}
          >
            <Maximize2 size={12} />
            <span>Notchly</span>
          </button>

          <button
            onClick={() => setMode("jsonlens")}
            className="btn-tactile"
            style={{
              padding: "7px 14px",
              background: mode === "jsonlens" ? "#ffffff" : "rgba(255, 255, 255, 0.05)",
              color: mode === "jsonlens" ? "#000000" : "rgba(255, 255, 255, 0.75)",
              border: mode === "jsonlens" ? "1px solid #ffffff" : "1px solid rgba(255, 255, 255, 0.1)",
              fontSize: "12px",
            }}
          >
            <FileCode size={12} />
            <span>JSONLens</span>
          </button>
        </div>

        {/* View Mode Toggle (Retina Display vs Interactive Sandbox) */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "3px",
            borderRadius: "var(--radius-full)",
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
          }}
        >
          <button
            onClick={() => setViewType("screen")}
            style={{
              padding: "5px 12px",
              borderRadius: "var(--radius-full)",
              border: "none",
              background: viewType === "screen" ? "#ffffff" : "transparent",
              color: viewType === "screen" ? "#000000" : "rgba(255, 255, 255, 0.6)",
              fontSize: "11px",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              transition: "all 0.2s ease",
            }}
          >
            <Eye size={11} />
            <span>Retina Display</span>
          </button>

          <button
            onClick={() => setViewType("interactive")}
            style={{
              padding: "5px 12px",
              borderRadius: "var(--radius-full)",
              border: "none",
              background: viewType === "interactive" ? "#ffffff" : "transparent",
              color: viewType === "interactive" ? "#000000" : "rgba(255, 255, 255, 0.6)",
              fontSize: "11px",
              fontWeight: 600,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "5px",
              transition: "all 0.2s ease",
            }}
          >
            <Sliders size={11} />
            <span>Interactive Sandbox</span>
          </button>
        </div>
      </div>

      {/* Apple Hardware MacBook Pro Enclosure */}
      <div
        style={{
          background: "#080809",
          borderRadius: "22px 22px 6px 6px",
          border: "1px solid rgba(255, 255, 255, 0.16)",
          padding: "10px 10px 0 10px",
          boxShadow:
            "0 32px 80px -20px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(255, 255, 255, 0.06)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Hardware Notch Bezel Bar */}
        <div
          style={{
            position: "relative",
            background: "#000000",
            borderRadius: "14px 14px 0 0",
            overflow: "hidden",
          }}
        >
          {/* Top Center Camera Notch */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: "50%",
              transform: "translateX(-50%)",
              width: "140px",
              height: "20px",
              background: "#000000",
              borderRadius: "0 0 10px 10px",
              zIndex: 10,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Camera Lens Specular Dot */}
            <div
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "radial-gradient(circle, #38bdf8 0%, #050508 80%)",
                boxShadow: "0 0 2px rgba(56, 189, 248, 0.6)",
              }}
            />
          </div>

          {/* macOS Menubar Simulation */}
          <div
            style={{
              height: "26px",
              background: "rgba(10, 10, 12, 0.95)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 14px",
              fontSize: "10.5px",
              color: "rgba(255, 255, 255, 0.65)",
              fontWeight: 500,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <span style={{ color: "#ffffff", fontWeight: 700 }}></span>
              <span style={{ color: "#ffffff", fontWeight: 600 }}>{toolMedia[mode].title}</span>
              <span style={{ display: "none" }}>File</span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "var(--font-mono)" }}>
              <span style={{ color: "var(--accent-emerald)" }}>● 100% Offline</span>
              <span>Tue 19:45</span>
            </div>
          </div>

          {/* SCREEN CONTENT AREA (16:9 Display Aspect) */}
          <div
            style={{
              position: "relative",
              width: "100%",
              minHeight: "440px",
              background: "#060608",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* Specular Diagonal Glass Reflection Gradient */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(125deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 30%, transparent 55%)",
                pointerEvents: "none",
                zIndex: 8,
              }}
            />

            {/* A. RETINA PHOTOGRAPHIC PRO SHOT */}
            {viewType === "screen" && (
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  animation: "fadeIn 0.35s ease",
                }}
              >
                <img
                  src={toolMedia[mode].image}
                  alt={`${toolMedia[mode].title} high resolution display preview`}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    objectFit: "contain",
                  }}
                />
              </div>
            )}

            {/* B. INTERACTIVE SANDBOX PLAYGROUND */}
            {viewType === "interactive" && (
              <div
                style={{
                  padding: "24px",
                  width: "100%",
                  height: "100%",
                  animation: "fadeIn 0.3s ease",
                }}
              >
                {/* 1. SpaceEX Interactive Panel */}
                {mode === "spaceex" && (
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
                      <div>
                        <div style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: "var(--accent-emerald)" }}>
                          SPACEEX // INTERACTIVE RECLAIM RADAR
                        </div>
                        <h4 style={{ fontSize: "1.15rem", fontWeight: 700, color: "#ffffff" }}>
                          Simulated Storage Cleanup
                        </h4>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>FREED</div>
                        <div style={{ fontSize: "1.1rem", fontWeight: 700, color: "#ffffff", fontFamily: "var(--font-mono)" }}>
                          {cleanedSpace.length === 0
                            ? "0.0 GB"
                            : cleanedSpace.length === 1
                            ? "38.4 GB"
                            : cleanedSpace.length === 2
                            ? "63.0 GB"
                            : "75.1 GB"}
                        </div>
                      </div>
                    </div>

                    <div
                      style={{
                        height: "18px",
                        borderRadius: "5px",
                        overflow: "hidden",
                        display: "flex",
                        background: "#141415",
                        marginBottom: "20px",
                      }}
                    >
                      <div style={{ width: "35%", background: "#38bdf8" }} />
                      <div
                        style={{
                          width: cleanedSpace.includes("xcode") ? "0%" : "25%",
                          background: "#f43f5e",
                          transition: "width 0.4s ease",
                        }}
                      />
                      <div
                        style={{
                          width: cleanedSpace.includes("docker") ? "0%" : "18%",
                          background: "#f59e0b",
                          transition: "width 0.4s ease",
                        }}
                      />
                      <div
                        style={{
                          width: cleanedSpace.includes("node") ? "0%" : "10%",
                          background: "#a855f7",
                          transition: "width 0.4s ease",
                        }}
                      />
                      <div style={{ flex: 1, background: "rgba(255, 255, 255, 0.05)" }} />
                    </div>

                    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px", marginBottom: "14px" }}>
                      {[
                        { id: "ai", label: "Hugging Face Model Weights", size: "24.8 GB", note: "Regenerable cache" },
                        { id: "cargo", label: "Cargo Build Targets (target/)", size: "16.4 GB", note: "Stale builds" },
                        { id: "npx", label: "Temporary NPX & Pip Binaries", size: "9.2 GB", note: "Orphaned downloads" },
                        { id: "xcode", label: "Xcode DerivedData & Caches", size: "38.4 GB", note: "Build artifacts" },
                      ].map((item) => (
                        <div
                          key={item.id}
                          style={{
                            padding: "12px 14px",
                            borderRadius: "8px",
                            background: "#0c0c0d",
                            border: "1px solid rgba(255, 255, 255, 0.08)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                          }}
                        >
                          <div>
                            <div style={{ fontSize: "12px", fontWeight: 600, color: "#ffffff" }}>{item.label}</div>
                            <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{item.size} • {item.note}</div>
                          </div>
                          <button
                            onClick={() => toggleCleanSpace(item.id)}
                            className="btn-tactile"
                            style={{
                              padding: "5px 10px",
                              fontSize: "11px",
                              background: cleanedSpace.includes(item.id) ? "rgba(16, 185, 129, 0.15)" : "#ffffff",
                              color: cleanedSpace.includes(item.id) ? "#34d399" : "#000000",
                            }}
                          >
                            {cleanedSpace.includes(item.id) ? "✓ Confirmed" : "Confirm Delete"}
                          </button>
                        </div>
                      ))}
                    </div>

                    <div style={{ padding: "8px 12px", background: "rgba(16, 185, 129, 0.06)", border: "1px solid rgba(16, 185, 129, 0.18)", borderRadius: "6px", fontSize: "11px", color: "var(--accent-emerald)" }}>
                      🛡️ Ask-Before-Delete Guarantee: SpaceEX never deletes blindly. Exact file paths, sizes, and regenerable tags are reviewed before any cleanup.
                    </div>
                  </div>
                )}

                {/* 2. PortPilot Interactive Panel */}
                {mode === "portpilot" && (
                  <div>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "14px" }}>
                      <div style={{ fontSize: "11px", fontFamily: "var(--font-mono)", color: "#38bdf8" }}>
                        PORTPILOT // REALTIME KERNEL SOCKET TERMINATION
                      </div>
                      <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>Click to terminate PID</div>
                    </div>

                    <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                      {[
                        { port: 3000, proc: "node (Next.js dev)", pid: 48192 },
                        { port: 5432, proc: "postgres (Local DB)", pid: 1284 },
                        { port: 8080, proc: "go (Microservice)", pid: 9021 },
                      ].map((item) => {
                        const isKilled = killedPorts.includes(item.port);
                        return (
                          <div
                            key={item.port}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "10px 14px",
                              borderRadius: "8px",
                              background: isKilled ? "rgba(239, 68, 68, 0.06)" : "#0c0c0d",
                              border: isKilled ? "1px solid rgba(239, 68, 68, 0.25)" : "1px solid rgba(255, 255, 255, 0.08)",
                            }}
                          >
                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                              <span
                                style={{
                                  width: "7px",
                                  height: "7px",
                                  borderRadius: "50%",
                                  background: isKilled ? "#ef4444" : "#10b981",
                                }}
                              />
                              <span style={{ fontFamily: "var(--font-mono)", fontWeight: 700, color: "#ffffff", fontSize: "13px" }}>
                                :{item.port}
                              </span>
                              <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{item.proc}</span>
                            </div>
                            <button
                              onClick={() => toggleKillPort(item.port)}
                              className="btn-tactile"
                              style={{
                                padding: "4px 10px",
                                fontSize: "11px",
                                background: isKilled ? "rgba(255, 255, 255, 0.08)" : "#ef4444",
                                color: "#ffffff",
                              }}
                            >
                              {isKilled ? "Restart" : "Kill"}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* 3. Notchly Interactive Panel */}
                {mode === "notchly" && (
                  <div style={{ textAlign: "center", padding: "20px 0" }}>
                    <h4 style={{ fontSize: "1.1rem", fontWeight: 700, color: "#ffffff", marginBottom: "18px" }}>
                      Live MacBook Notch Dynamic Island
                    </h4>
                    <div
                      onClick={() => setNotchExpanded(!notchExpanded)}
                      style={{
                        background: "#000000",
                        color: "#ffffff",
                        borderRadius: notchExpanded ? "26px" : "0 0 16px 16px",
                        padding: notchExpanded ? "14px 20px" : "8px 16px",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "16px",
                        cursor: "pointer",
                        border: "1px solid rgba(255, 255, 255, 0.16)",
                        boxShadow: "0 16px 36px rgba(0, 0, 0, 0.8)",
                        transition: "all 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
                        minWidth: notchExpanded ? "340px" : "200px",
                      }}
                    >
                      <div style={{ fontSize: "12px", fontWeight: 600 }}>♪ Solaris Ambient</div>
                      <div style={{ fontSize: "11px", color: "var(--accent-emerald)" }}>98% Battery</div>
                    </div>
                    <div style={{ marginTop: "16px", fontSize: "11px", color: "var(--text-muted)" }}>
                      Click the notch to expand/collapse
                    </div>
                  </div>
                )}

                {/* 4. JSONLens Interactive Panel */}
                {mode === "jsonlens" && (
                  <div
                    style={{
                      background: "#080809",
                      borderRadius: "8px",
                      padding: "14px",
                      fontFamily: "var(--font-mono)",
                      fontSize: "12px",
                      lineHeight: 1.7,
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                    }}
                  >
                    <div><span style={{ color: "#f43f5e" }}>{"{"}</span></div>
                    <div style={{ paddingLeft: "16px" }}><span style={{ color: "#38bdf8" }}>&quot;tool&quot;</span>: <span style={{ color: "#f59e0b" }}>&quot;JSONLens&quot;</span>,</div>
                    <div style={{ paddingLeft: "16px" }}><span style={{ color: "#38bdf8" }}>&quot;offline&quot;</span>: <span style={{ color: "#34d399" }}>true</span>,</div>
                    <div style={{ paddingLeft: "16px" }}><span style={{ color: "#38bdf8" }}>&quot;nodes&quot;</span>: <span style={{ color: "#a855f7" }}>100000</span></div>
                    <div><span style={{ color: "#f43f5e" }}>{"}"}</span></div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* MacBook Pro Bottom Lip & Thumb Indentation */}
        <div
          style={{
            height: "14px",
            background: "linear-gradient(180deg, #1c1c1f 0%, #0d0d0f 100%)",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            position: "relative",
            display: "flex",
            justifyContent: "center",
          }}
        >
          {/* Thumb Notch Indentation */}
          <div
            style={{
              width: "72px",
              height: "4px",
              background: "#050505",
              borderRadius: "0 0 4px 4px",
              border: "1px solid rgba(255, 255, 255, 0.12)",
              borderTop: "none",
            }}
          />
        </div>
      </div>
    </div>
  );
}
