"use client";

import { useState } from "react";
import { HardDrive, Trash2, CheckCircle2, ShieldCheck, RefreshCw, Layers, PieChart } from "lucide-react";

interface JunkCategory {
  id: string;
  name: string;
  category: string;
  sizeGB: number;
  path: string;
  color: string;
  selected: boolean;
}

const INITIAL_CATEGORIES: JunkCategory[] = [
  { id: "xcode", name: "Xcode DerivedData & Archives", category: "Developer", sizeGB: 34.8, path: "~/Library/Developer/Xcode/DerivedData", color: "#38bdf8", selected: true },
  { id: "docker", name: "Dangling Docker Volumes & Images", category: "Containers", sizeGB: 28.4, path: "~/Library/Containers/com.docker.docker", color: "#818cf8", selected: true },
  { id: "hf", name: "Hugging Face Model Cache", category: "AI & ML", sizeGB: 18.2, path: "~/.cache/huggingface/hub", color: "#c084fc", selected: true },
  { id: "cargo", name: "Stale Rust / Cargo Target Bins", category: "Developer", sizeGB: 12.6, path: "projects/**/target/release", color: "#f472b6", selected: false },
  { id: "pip", name: "Pip & UV Bytecode Wheel Caches", category: "Runtimes", sizeGB: 6.4, path: "~/Library/Caches/pip", color: "#34d399", selected: true },
  { id: "trash", name: "macOS Trash & Incomplete Downloads", category: "System", sizeGB: 9.5, path: "~/.Trash", color: "#fbbf24", selected: true },
];

export function SpaceExHeroStage() {
  const [categories, setCategories] = useState<JunkCategory[]>(INITIAL_CATEGORIES);
  const [activeTab, setActiveTab] = useState<"sunburst" | "folders" | "treemap">("sunburst");
  const [purgedGB, setPurgedGB] = useState<number>(0);
  const [isPurging, setIsPurging] = useState(false);

  const selectedGB = categories
    .filter((c) => c.selected)
    .reduce((acc, curr) => acc + curr.sizeGB, 0);

  const toggleCategory = (id: string) => {
    setCategories((prev) =>
      prev.map((c) => (c.id === id ? { ...c, selected: !c.selected } : c))
    );
  };

  const handlePurge = () => {
    setIsPurging(true);
    setTimeout(() => {
      setPurgedGB((prev) => prev + selectedGB);
      setCategories((prev) => prev.filter((c) => !c.selected));
      setIsPurging(false);
    }, 600);
  };

  const handleReset = () => {
    setCategories(INITIAL_CATEGORIES);
    setPurgedGB(0);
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
        {/* Window Titlebar */}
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
              SpaceEX — Macintosh HD Deep Scan (8 Views)
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <button
              onClick={() => setActiveTab("sunburst")}
              style={{
                background: activeTab === "sunburst" ? "rgba(255, 255, 255, 0.12)" : "transparent",
                border: "none",
                color: activeTab === "sunburst" ? "#ffffff" : "rgba(255, 255, 255, 0.5)",
                padding: "4px 8px",
                borderRadius: "4px",
                fontSize: "11px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <PieChart size={12} />
              <span>Sunburst</span>
            </button>
            <button
              onClick={() => setActiveTab("folders")}
              style={{
                background: activeTab === "folders" ? "rgba(255, 255, 255, 0.12)" : "transparent",
                border: "none",
                color: activeTab === "folders" ? "#ffffff" : "rgba(255, 255, 255, 0.5)",
                padding: "4px 8px",
                borderRadius: "4px",
                fontSize: "11px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
            >
              <Layers size={12} />
              <span>Breakdown</span>
            </button>
          </div>
        </div>

        {/* Content Workbench */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
          {/* Left: Visual Storage Chart */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              borderRadius: "12px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "12px" }}>
                <div>
                  <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                    RECLAIMABLE STORAGE
                  </div>
                  <div style={{ fontSize: "1.8rem", fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
                    {selectedGB > 0 ? `${selectedGB.toFixed(1)} GB` : "Drive Cleaned"}
                  </div>
                </div>

                {purgedGB > 0 && (
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: "0.7rem", fontFamily: "var(--font-mono)", color: "var(--accent-emerald)" }}>
                      FREED THIS SESSION
                    </div>
                    <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--accent-emerald)" }}>
                      +{purgedGB.toFixed(1)} GB
                    </div>
                  </div>
                )}
              </div>

              {/* Multi-segment Storage Bar */}
              <div
                style={{
                  height: "16px",
                  borderRadius: "8px",
                  background: "rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  overflow: "hidden",
                  gap: "2px",
                  marginBottom: "20px",
                }}
              >
                {categories.map((c) => (
                  <div
                    key={c.id}
                    title={`${c.name}: ${c.sizeGB} GB`}
                    style={{
                      height: "100%",
                      width: `${(c.sizeGB / 110) * 100}%`,
                      background: c.selected ? c.color : "rgba(255, 255, 255, 0.15)",
                      opacity: c.selected ? 1 : 0.4,
                      transition: "all 0.3s ease",
                    }}
                  />
                ))}
              </div>

              {/* Sunburst Radar Rings Simulation */}
              <div
                style={{
                  position: "relative",
                  height: "180px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Outer Ring */}
                <div
                  style={{
                    position: "absolute",
                    width: "170px",
                    height: "170px",
                    borderRadius: "50%",
                    border: "2px dashed rgba(56, 189, 248, 0.3)",
                    animation: "spin 25s linear infinite",
                  }}
                />
                {/* Mid Ring */}
                <div
                  style={{
                    position: "absolute",
                    width: "120px",
                    height: "120px",
                    borderRadius: "50%",
                    border: "2px solid rgba(192, 132, 252, 0.4)",
                  }}
                />
                {/* Core */}
                <div
                  style={{
                    width: "70px",
                    height: "70px",
                    borderRadius: "50%",
                    background: "radial-gradient(circle, rgba(56, 189, 248, 0.3), transparent 70%), #121217",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <HardDrive size={18} color="#38bdf8" />
                  <span style={{ fontSize: "9px", fontFamily: "var(--font-mono)", color: "rgba(255, 255, 255, 0.7)", marginTop: "2px" }}>
                    APFS
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                fontSize: "0.72rem",
                color: "var(--accent-emerald)",
                background: "rgba(16, 185, 129, 0.08)",
                padding: "8px 12px",
                borderRadius: "6px",
                border: "1px solid rgba(16, 185, 129, 0.2)",
              }}
            >
              <ShieldCheck size={14} />
              <span>Ask-Before-Delete Guarantee: Zero unconfirmed system deletions.</span>
            </div>
          </div>

          {/* Right: Deletion Queue & Controls */}
          <div>
            <div style={{ fontSize: "0.8rem", fontWeight: 600, color: "#ffffff", marginBottom: "10px", display: "flex", justifyContent: "space-between" }}>
              <span>Review Deletion Candidates</span>
              <span style={{ color: "var(--text-muted)", fontSize: "0.72rem" }}>Click to toggle</span>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px", maxHeight: "250px", overflowY: "auto", marginBottom: "16px" }}>
              {categories.length === 0 ? (
                <div style={{ padding: "40px 20px", textAlign: "center", color: "var(--accent-emerald)", fontSize: "0.85rem" }}>
                  <CheckCircle2 size={32} style={{ margin: "0 auto 8px" }} />
                  <div>All junk safely purged! Reclaimed {purgedGB.toFixed(1)} GB.</div>
                </div>
              ) : (
                categories.map((c) => (
                  <div
                    key={c.id}
                    onClick={() => toggleCategory(c.id)}
                    style={{
                      padding: "10px 12px",
                      borderRadius: "8px",
                      background: c.selected ? "rgba(255, 255, 255, 0.06)" : "rgba(255, 255, 255, 0.02)",
                      border: `1px solid ${c.selected ? c.color : "rgba(255, 255, 255, 0.06)"}`,
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      transition: "all 0.15s ease",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                      <div
                        style={{
                          width: "14px",
                          height: "14px",
                          borderRadius: "4px",
                          border: `1px solid ${c.selected ? c.color : "rgba(255, 255, 255, 0.3)"}`,
                          background: c.selected ? c.color : "transparent",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        {c.selected && <span style={{ color: "#000", fontSize: "10px", fontWeight: 800 }}>✓</span>}
                      </div>
                      <div>
                        <div style={{ fontSize: "0.78rem", fontWeight: 600, color: "#ffffff" }}>{c.name}</div>
                        <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                          {c.path}
                        </div>
                      </div>
                    </div>
                    <div style={{ fontSize: "0.82rem", fontWeight: 700, color: c.color, fontFamily: "var(--font-mono)" }}>
                      {c.sizeGB} GB
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Actions */}
            <div style={{ display: "flex", gap: "10px" }}>
              {categories.length > 0 ? (
                <button
                  onClick={handlePurge}
                  disabled={selectedGB === 0 || isPurging}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: selectedGB > 0 ? "#ef4444" : "rgba(255, 255, 255, 0.1)",
                    color: "#ffffff",
                    border: "none",
                    padding: "12px",
                    borderRadius: "8px",
                    fontWeight: 700,
                    fontSize: "0.82rem",
                    cursor: selectedGB > 0 ? "pointer" : "not-allowed",
                  }}
                >
                  <Trash2 size={14} />
                  <span>{isPurging ? "Purging..." : `Purge Selected (${selectedGB.toFixed(1)} GB)`}</span>
                </button>
              ) : (
                <button
                  onClick={handleReset}
                  style={{
                    flex: 1,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    background: "rgba(255, 255, 255, 0.1)",
                    color: "#ffffff",
                    border: "1px solid rgba(255, 255, 255, 0.2)",
                    padding: "12px",
                    borderRadius: "8px",
                    fontWeight: 600,
                    fontSize: "0.82rem",
                    cursor: "pointer",
                  }}
                >
                  <RefreshCw size={14} />
                  <span>Reset Demo Simulation</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
