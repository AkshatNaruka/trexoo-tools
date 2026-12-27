"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { curlCommandFor, downloadUrlFor, zipUrlFor } from "@/lib/downloads";

const SPACEEX_PRICE = craftProductPrice("spaceex");

interface StorageBlock {
  id: string;
  label: string;
  gb: number;
  color: string;
  path: string;
  items: string;
}

const BLOCKS: StorageBlock[] = [
  {
    id: "xcode",
    label: "Xcode DerivedData",
    gb: 48.2,
    color: "#f59e0b",
    path: "~/Library/Developer/Xcode/DerivedData",
    items: "142 build indexes · Safe to purge",
  },
  {
    id: "docker",
    label: "Docker VM & Volumes",
    gb: 34.1,
    color: "#38bdf8",
    path: "~/Library/Containers/com.docker.docker",
    items: "19 dangling images · 8 unused volumes",
  },
  {
    id: "sim",
    label: "iOS Simulators",
    gb: 24.5,
    color: "#2997FF",
    path: "~/Library/Developer/CoreSimulator/Devices",
    items: "4 legacy runtimes (iOS 16–17)",
  },
  {
    id: "node",
    label: "Stale node_modules",
    gb: 19.4,
    color: "#10b981",
    path: "~/Projects/**/node_modules",
    items: "37 folders untouched for > 60 days",
  },
  {
    id: "cache",
    label: "System & App Caches",
    gb: 16.8,
    color: "#f43f5e",
    path: "~/Library/Caches",
    items: "Browser, Homebrew & SwiftPM caches",
  },
];

function SpaceExStage() {
  const [purged, setPurged] = useState<string[]>([]);
  const [selectedId, setSelectedId] = useState<string>("xcode");

  const totalPurgeable = BLOCKS.reduce((acc, b) => acc + b.gb, 0);
  const reclaimed = BLOCKS.filter((b) => purged.includes(b.id)).reduce((acc, b) => acc + b.gb, 0);
  const remaining = Math.max(0, totalPurgeable - reclaimed);
  const selected = BLOCKS.find((b) => b.id === selectedId) ?? BLOCKS[0];

  const togglePurge = (id: string) => {
    setPurged((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div style={{ padding: "20px 22px 22px" }}>
      {/* Top Disk Telemetry Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "baseline",
          marginBottom: 12,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <span
            style={{
              fontSize: 28,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              color: "#fff",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {remaining.toFixed(1)} GB
          </span>
          <span style={{ fontSize: 13, color: "rgba(255,255,255,0.58)", marginLeft: 8 }}>
            purgeable developer &amp; system bloat found
          </span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {reclaimed > 0 && (
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                color: "#34d399",
                background: "rgba(16, 185, 129, 0.14)",
                padding: "4px 11px",
                borderRadius: 99,
              }}
            >
              +{reclaimed.toFixed(1)} GB Reclaimed
            </span>
          )}
          <button
            type="button"
            onClick={() =>
              setPurged(purged.length === BLOCKS.length ? [] : BLOCKS.map((b) => b.id))
            }
            style={{
              background: "#f59e0b",
              color: "#140c02",
              border: "none",
              borderRadius: 99,
              padding: "6px 14px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {purged.length === BLOCKS.length ? "Restore Demo Disk" : "Purge All 143 GB"}
          </button>
        </div>
      </div>

      {/* Proportional Multi-Segment Storage Bar */}
      <div
        style={{
          height: 18,
          borderRadius: 99,
          background: "rgba(255,255,255,0.06)",
          overflow: "hidden",
          display: "flex",
          gap: 3,
          padding: 3,
          marginBottom: 18,
        }}
      >
        {BLOCKS.map((b) => {
          const isGone = purged.includes(b.id);
          return (
            <div
              key={b.id}
              onClick={() => setSelectedId(b.id)}
              title={`${b.label}: ${b.gb} GB`}
              style={{
                flex: isGone ? 0.001 : b.gb,
                background: b.color,
                borderRadius: 99,
                cursor: "pointer",
                opacity: selectedId === b.id ? 1 : 0.78,
                transition: "all 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          );
        })}
      </div>

      {/* Interactive Storage Blocks Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 8 }}>
        {BLOCKS.map((b) => {
          const isGone = purged.includes(b.id);
          const isSel = selectedId === b.id;
          return (
            <div
              key={b.id}
              onClick={() => setSelectedId(b.id)}
              style={{
                padding: "12px 14px",
                borderRadius: 12,
                background: isSel ? "rgba(245, 158, 11, 0.12)" : "rgba(255,255,255,0.03)",
                border: isSel
                  ? "1px solid rgba(245, 158, 11, 0.4)"
                  : "1px solid rgba(255,255,255,0.07)",
                opacity: isGone ? 0.42 : 1,
                cursor: "pointer",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: 10,
                transition: "all 0.2s ease",
              }}
            >
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: b.color,
                      display: "inline-block",
                    }}
                  />
                  <span style={{ fontSize: 13, fontWeight: 650, color: "#fff" }}>{b.label}</span>
                </div>
                <div
                  style={{
                    fontSize: 11.5,
                    color: "rgba(255,255,255,0.52)",
                    marginTop: 3,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {isGone ? "0.0 GB · Purged" : `${b.gb} GB`}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  togglePurge(b.id);
                }}
                style={{
                  background: isGone ? "rgba(16, 185, 129, 0.18)" : "rgba(255,255,255,0.08)",
                  color: isGone ? "#34d399" : "#fff",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: 99,
                  padding: "4px 10px",
                  fontSize: 11,
                  fontWeight: 650,
                  cursor: "pointer",
                }}
              >
                {isGone ? "Freed ✓" : "Reclaim"}
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected Path Inspector */}
      <div
        style={{
          marginTop: 14,
          padding: "10px 14px",
          borderRadius: 10,
          background: "rgba(0,0,0,0.38)",
          border: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12,
          color: "rgba(255,255,255,0.68)",
          fontFamily: "var(--mono)",
          flexWrap: "wrap",
          gap: 8,
        }}
      >
        <span>{selected.path}</span>
        <span style={{ color: "#f59e0b" }}>{selected.items}</span>
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "spaceex",
  name: "SpaceEX",
  glyph: "◎",
  price: SPACEEX_PRICE,
  downloadUrl: downloadUrlFor("spaceex"),
  downloadAltUrl: zipUrlFor("spaceex"),
  terminalCommand: curlCommandFor("spaceex"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f7f5f2",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#efeae2",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(245, 158, 11, 0.34)",
    "--stage-glow-2": "rgba(234, 88, 12, 0.24)",
    "--stage-bg-1": "#1c130a",
    "--stage-bg-2": "#0d0905",
  } as React.CSSProperties,
  eyebrow: "Visual Storage & Developer Cache Studio",
  heroTitleMain: "Find the gigabytes",
  heroTitleSerif: "hiding in plain sight.",
  heroSub:
    "macOS calls it ‘System Data’. SpaceEX shows you what it actually is — Xcode DerivedData, stale node_modules, Docker layers, and caches — and reclaims it in seconds.",
  heroNote: `macOS 14+ · Native APFS Scanner · One-time ${SPACEEX_PRICE} purchase, no subscription`,
  menubarLeft: ["Scan", "Developer Bloat", "Sunburst", "Large Files"],
  menubarStatus: "143.0 GB Reclaimable",
  windowTitle: "SpaceEX — Macintosh HD Visualizer",
  windowBadge: "APFS Parallel Engine",
  heroStage: <SpaceExStage />,
  statementMain: "Your 1 TB SSD isn’t full of your work.",
  statementSerif: "It’s full of forgotten build artifacts.",
  statementDim: "See them. Clear them. Move on.",
  ticker: [
    `One-time purchase (${SPACEEX_PRICE})`,
    "Multi-threaded APFS scan",
    "Xcode DerivedData purge",
    "node_modules hunter",
    "Docker & Simulator cleanup",
    "60fps Metal treemap",
    "Safe Trash or direct delete",
  ],
  sceneEyebrow: "Developer-aware intelligence",
  sceneTitleMain: "Unmask ‘System Data’,",
  sceneTitleSerif: "down to the folder.",
  sceneSub:
    "Generic cleaners guess. SpaceEX understands developer toolchains, build caches, and package managers so you only remove what can be safely regenerated.",
  scenes: [
    {
      tag: "Xcode & iOS",
      eyebrow: "Apple Developer Caches",
      title: "Reclaim 40+ GB of DerivedData and old iOS Simulators.",
      detail:
        "Clear stale build indexes, symbol caches, Archives, and iOS 16/17 simulator runtimes without touching your active Xcode projects.",
      badge: "Avg. 48 GB Freed",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(245, 158, 11, 0.12)",
            border: "1px solid rgba(245, 158, 11, 0.3)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#fde68a",
          }}
        >
          ~/Library/Developer/Xcode/DerivedData &middot; 48.2 GB &rarr; Safe to purge
        </div>
      ),
    },
    {
      tag: "node_modules",
      eyebrow: "JavaScript & Rust Artifacts",
      title: "Find every dormant node_modules and Cargo target/ folder.",
      detail:
        "SpaceEX checks last-modified timestamps across your repos and highlights heavy dependency folders in projects you haven’t opened in months.",
      badge: "pnpm · npm · Cargo",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(16, 185, 129, 0.12)",
            border: "1px solid rgba(16, 185, 129, 0.3)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#a7f3d0",
          }}
        >
          37 dormant node_modules folders (&gt;60 days idle) &middot; 19.4 GB
        </div>
      ),
    },
    {
      tag: "Docker & VMs",
      eyebrow: "Containers & Virtual Disks",
      title: "Spot bloated Docker.raw images and orphaned volumes.",
      detail:
        "Inspect container overlays, Ollama model weights, and local LLM caches that quietly grow to tens of gigabytes.",
      badge: "Containers & AI Models",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(56, 189, 248, 0.12)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#bae6fd",
          }}
        >
          Docker.raw (34.1 GB) + ~/.ollama/models (22.0 GB)
        </div>
      ),
    },
    {
      tag: "Large Media",
      eyebrow: "4K Recordings & DMGs",
      title: "Surface forgotten screen recordings and .dmg installers.",
      detail:
        "Instantly list every file over 500 MB across Downloads, Desktop, and Movies so you can archive or delete them in one pass.",
      badge: "> 500 MB Filter",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(244, 63, 94, 0.12)",
            border: "1px solid rgba(244, 63, 94, 0.3)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#fecdd3",
          }}
        >
          14 forgotten .dmg installers in ~/Downloads &middot; 11.6 GB
        </div>
      ),
    },
  ],
  ambientPill: "Smart Guardrails",
  ambientTitle: "Never touches your source code, documents, or keys.",
  ambientSub: "Only regenerable caches and explicitly selected files.",
  ambientPrivacy: "100% offline APFS scanner · Zero telemetry",
  aboutIntroMain: "Storage cleaners shouldn’t charge a yearly rent:",
  aboutIntroSerif: "or hide behind mystery checkboxes.",
  aboutIntroTail:
    "SpaceEX gives you a transparent visual map of every byte on your Mac, powered by a parallel Swift APFS traversal engine.",
  bentoDarkTitle: "Parallel APFS traversal:",
  bentoDarkMuted:
    "scans ratusan of thousands of files across Apple Silicon efficiency and performance cores in seconds.",
  bentoToggleLabel: "Dev Mode",
  bentoTogglePillOff: "Standard Scan",
  bentoTogglePillOn: "Dev Caches Active",
  bentoGlassLabel: "60fps Metal storage map",
  bentoStatBig: "143GB",
  bentoStatTitle: "Average space recovered",
  bentoStatDesc:
    "Across Xcode, Docker, node_modules, Homebrew, and application caches on developer Macs.",
  bentoRows: [
    { label: "Xcode & iOS", dots: 5, val: "48 GB" },
    { label: "Containers", dots: 4, val: "34 GB" },
    { label: "JS / Rust", dots: 3, val: "19 GB" },
  ],
  bentoTiles: [
    { icon: "◎", label: "Sunburst Map", hot: true },
    { icon: "🛠", label: "Xcode Purge" },
    { icon: "📦", label: "Node Hunter" },
    { icon: "🗑", label: "Safe Trash" },
  ],
  bentoNumBig: "8.4×",
  bentoNumTitle: "Faster than Finder",
  bentoNumDesc:
    "Reads APFS directory metadata in parallel without bogging down your system.",
  specs: [
    { v: "800k+", u: "files/s", l: "Parallel APFS metadata scanner tuned for Apple Silicon NVMe SSDs." },
    { v: "60", u: "fps", l: "Hardware-accelerated interactive treemap and sunburst drill-down." },
    { v: "25+", u: "detectors", l: "Built-in signatures for Xcode, Cargo, Gradle, npm, pnpm, Docker, and Brew." },
    { v: "0", u: "daemons", l: "Runs only when you open it. Zero background monitors eating RAM." },
    { v: "14+", u: "macOS", l: "Native Swift & SwiftUI binary for macOS Sonoma and Sequoia." },
    { v: SPACEEX_PRICE, u: "once", l: "One-time standalone license. Replaces $39/year cleaner subscriptions." },
  ],
  accordion: [
    {
      label: "Sunburst",
      eyebrow: "Visual Drill-Down",
      titleMain: "Click any ring.",
      titleSerif: "Dive ten folders deep.",
      desc: "Navigate your entire drive visually at 60fps. Spot massive subdirectories immediately by arc size and color.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#fcd34d" }}>
          Macintosh HD &rarr; Users &rarr; Library &rarr; Developer (72.7 GB)
        </div>
      ),
    },
    {
      label: "Dev Purge",
      eyebrow: "Toolchain Cleanup",
      titleMain: "One-click sweep",
      titleSerif: "for build artifacts.",
      desc: "Reclaim DerivedData, SwiftPM caches, Gradle daemons, Cargo targets, and old node_modules in a single batch.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#93c5fd" }}>
          Selected: DerivedData + 37 idle node_modules &rarr; Reclaim 67.6 GB
        </div>
      ),
    },
    {
      label: "Safety",
      eyebrow: "Protected Paths",
      titleMain: "Hard guardrails",
      titleSerif: "around your work.",
      desc: "System integrity paths, git repositories, and personal documents are protected by default. Move to Trash or delete permanently.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          ✓ Git working trees &amp; uncommitted files automatically excluded
        </div>
      ),
    },
  ],
  stepsHeadMain: "Scan once.",
  stepsHeadSerif: "Breathe easy again.",
  steps: [
    {
      num: "01.",
      title: "Grant Full Disk or Folder access.",
      desc: "Choose whether to scan your entire Macintosh HD, your Home directory, or an external volume.",
    },
    {
      num: "02.",
      title: "Watch the storage map bloom.",
      desc: "In seconds, SpaceEX renders every folder proportionally so the biggest culprits jump off the screen.",
    },
    {
      num: "03.",
      title: "Review Developer Bloat recommendations.",
      desc: "Toggle safe regenerable caches like Xcode DerivedData, old Simulators, and dormant node_modules.",
    },
    {
      num: "04.",
      title: "Reclaim tens of gigabytes.",
      desc: "Send selected bloat to Trash or purge immediately and watch your available APFS free space jump.",
    },
  ],
  faqs: [
    {
      q: "Is SpaceEX a subscription like CleanMyMac or DaisyDisk?",
      a: `No. SpaceEX is a one-time standalone purchase of ${SPACEEX_PRICE}. There are no annual renewals, no bundle packs, and no recurring fees.`,
    },
    {
      q: "Will purging Developer Bloat break my codebases?",
      a: "No. SpaceEX only flags regenerable build caches (like Xcode DerivedData, npm/pnpm store caches, and dormant node_modules) and never touches your source files or git history.",
    },
    {
      q: "Does SpaceEX install background menu bar agents?",
      a: "Never. SpaceEX runs only when you launch it and exits completely when you close the window.",
    },
    {
      q: "Can I scan external SSDs and network drives?",
      a: "Yes. You can point SpaceEX at any mounted APFS, HFS+, ExFAT, or SMB volume.",
    },
  ],
  priceDesc:
    "Own a permanent visual disk analyzer and developer cache cleaner for less than one month of cloud storage.",
  priceFeats: [
    "Multi-threaded APFS disk visualizer & treemap",
    "One-click Xcode DerivedData & iOS Simulator purge",
    "Dormant node_modules, Cargo & Gradle target hunter",
    "Large file (>500 MB) & duplicate archive radar",
    "External SSD & mounted volume support",
    "Zero background daemons or telemetry",
    `One-time ${SPACEEX_PRICE} purchase — no subscription ever`,
  ],
  finalTitleMain: "Stop rationing disk space.",
  finalTitleSerif: "Reclaim your Mac.",
  footerEyebrow: "Visual APFS storage studio",
  footerStatementMain: "Every gigabyte on your Mac",
  footerStatementDim: "— caches, builds, containers, media —",
  footerStatementTail: "mapped and reclaimable in seconds.",
  siblingLinks: craftSiblingLinks(['notchly', 'portpilot', 'imageshrink', 'jsonlens']),
};

export default function SpaceExSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
