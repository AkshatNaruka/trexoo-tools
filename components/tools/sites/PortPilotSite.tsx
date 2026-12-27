"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const PORTPILOT_PRICE = craftProductPrice("portpilot");

interface PortRow {
  port: number;
  proc: string;
  pid: number;
  mem: string;
  cat: "Web" | "Database" | "Docker";
  cmd: string;
}

const INITIAL_PORTS: PortRow[] = [
  { port: 3000, proc: "next-server", pid: 48210, mem: "142 MB", cat: "Web", cmd: "node .next/standalone/server.js" },
  { port: 5432, proc: "postgres", pid: 1904, mem: "68 MB", cat: "Database", cmd: "/opt/homebrew/opt/postgresql@16/bin/postgres" },
  { port: 8080, proc: "com.docker.backend", pid: 8832, mem: "310 MB", cat: "Docker", cmd: "docker-proxy -proto tcp -host-port 8080" },
  { port: 6379, proc: "redis-server", pid: 2219, mem: "18 MB", cat: "Database", cmd: "redis-server 127.0.0.1:6379" },
  { port: 5173, proc: "vite", pid: 51092, mem: "94 MB", cat: "Web", cmd: "node node_modules/.bin/vite --port 5173" },
];

function PortPilotStage() {
  const [killed, setKilled] = useState<number[]>([]);
  const [filter, setFilter] = useState<"All" | "Web" | "Database" | "Docker">("All");
  const [selectedPort, setSelectedPort] = useState<number>(3000);

  const visible = INITIAL_PORTS.filter((p) => filter === "All" || p.cat === filter);
  const activeCount = INITIAL_PORTS.length - killed.length;
  const inspected = INITIAL_PORTS.find((p) => p.port === selectedPort) ?? INITIAL_PORTS[0];

  const toggleKill = (port: number) => {
    setKilled((prev) => (prev.includes(port) ? prev.filter((x) => x !== port) : [...prev, port]));
  };

  return (
    <div style={{ padding: "20px 22px 22px" }}>
      {/* Top Filter & Status Bar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
          marginBottom: 16,
        }}
      >
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {(["All", "Web", "Database", "Docker"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              style={{
                background: filter === cat ? "#10b981" : "rgba(255,255,255,0.06)",
                color: filter === cat ? "#04130e" : "rgba(255,255,255,0.72)",
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: 99,
                padding: "5px 13px",
                fontSize: 12,
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, color: "rgba(255,255,255,0.58)" }}>
            {activeCount} listening &middot; {killed.length} freed
          </span>
          {killed.length > 0 && (
            <button
              type="button"
              onClick={() => setKilled([])}
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.14)",
                borderRadius: 99,
                padding: "4px 11px",
                fontSize: 11.5,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              Respawn All
            </button>
          )}
        </div>
      </div>

      {/* Interactive Port Rows */}
      <div style={{ display: "grid", gap: 8 }}>
        {visible.map((row) => {
          const isDead = killed.includes(row.port);
          const isSelected = selectedPort === row.port;
          return (
            <div
              key={row.port}
              onClick={() => setSelectedPort(row.port)}
              style={{
                display: "grid",
                gridTemplateColumns: "96px 1.2fr 90px 90px 108px",
                alignItems: "center",
                gap: 12,
                padding: "11px 14px",
                borderRadius: 12,
                background: isSelected ? "rgba(16, 185, 129, 0.11)" : "rgba(255,255,255,0.03)",
                border: isSelected
                  ? "1px solid rgba(16, 185, 129, 0.38)"
                  : "1px solid rgba(255,255,255,0.07)",
                opacity: isDead ? 0.48 : 1,
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <span
                style={{
                  fontFamily: "var(--mono)",
                  fontSize: 13.5,
                  fontWeight: 700,
                  color: isDead ? "rgba(255,255,255,0.4)" : "#10b981",
                }}
              >
                :{row.port}
              </span>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 650, color: "#fff" }}>{row.proc}</div>
                <div
                  style={{
                    fontSize: 11,
                    color: "rgba(255,255,255,0.46)",
                    fontFamily: "var(--mono)",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    maxWidth: 260,
                  }}
                >
                  {row.cmd}
                </div>
              </div>
              <span
                style={{
                  fontSize: 12,
                  fontFamily: "var(--mono)",
                  color: "rgba(255,255,255,0.58)",
                }}
              >
                PID {row.pid}
              </span>
              <span
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.58)",
                }}
              >
                {row.mem}
              </span>
              <div style={{ textAlign: "right" }}>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleKill(row.port);
                  }}
                  style={{
                    background: isDead ? "rgba(16, 185, 129, 0.18)" : "rgba(239, 68, 68, 0.16)",
                    color: isDead ? "#34d399" : "#fca5a5",
                    border: isDead
                      ? "1px solid rgba(16, 185, 129, 0.35)"
                      : "1px solid rgba(239, 68, 68, 0.32)",
                    borderRadius: 99,
                    padding: "5px 12px",
                    fontSize: 11.5,
                    fontWeight: 650,
                    cursor: "pointer",
                  }}
                >
                  {isDead ? "Freed ✓" : "Kill Port"}
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Inspector Footer */}
      <div
        style={{
          marginTop: 14,
          padding: "10px 14px",
          borderRadius: 10,
          background: "rgba(0,0,0,0.35)",
          border: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12,
          color: "rgba(255,255,255,0.65)",
          fontFamily: "var(--mono)",
        }}
      >
        <span>
          Inspecting :{inspected.port} &rarr; {inspected.cmd}
        </span>
        <span style={{ color: "#10b981" }}>Click any port to kill or respawn</span>
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "portpilot",
  name: "PortPilot",
  glyph: "⌘",
  price: PORTPILOT_PRICE,
  downloadUrl: downloadUrlFor("portpilot"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f4f6f5",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#e8ecea",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(16, 185, 129, 0.32)",
    "--stage-glow-2": "rgba(14, 165, 233, 0.24)",
    "--stage-bg-1": "#091915",
    "--stage-bg-2": "#050d0b",
  } as React.CSSProperties,
  eyebrow: "Native macOS Menu Bar Radar",
  heroTitleMain: "Every listening port,",
  heroTitleSerif: "under your thumb.",
  heroSub:
    "Stop typing lsof and kill -9 into a terminal. PortPilot lives quietly in your macOS menu bar and frees stuck localhost ports in one click.",
  heroNote: `macOS 14+ · Native Swift · One-time ${PORTPILOT_PRICE} purchase, no subscription`,
  menubarLeft: ["Ports", "Processes", "Docker", "Favorites"],
  menubarStatus: "5 Listening · 0 Conflicts",
  windowTitle: "PortPilot — Menu Bar Radar",
  windowBadge: "Live Kernel Socket Scan",
  heroStage: <PortPilotStage />,
  statementMain: " EADDRINUSE shouldn’t break your flow.",
  statementSerif: "One glance up, one click, and port 3000 is yours again.",
  statementDim: "No terminal tabs required.",
  ticker: [
    `One-time purchase (${PORTPILOT_PRICE})`,
    "Native Swift",
    "Menu bar resident",
    "1-click SIGTERM / SIGKILL",
    "Docker container mapping",
    "Pinned favorite ports",
    "Zero CPU at idle",
  ],
  sceneEyebrow: "Built for local development",
  sceneTitleMain: "Know what owns the port,",
  sceneTitleSerif: "before you kill it.",
  sceneSub:
    "Node servers, Postgres clusters, Docker proxies, and orphaned zombie processes — grouped cleanly so you never terminate the wrong service.",
  scenes: [
    {
      tag: "Node & Web",
      eyebrow: "Frontend & API Servers",
      title: "Instant relief when :3000 or :5173 hangs.",
      detail:
        "See the exact working directory and command behind every Node, Bun, Vite, or Next.js process and free the port without hunting down PIDs.",
      badge: ":3000 · :5173 · :8000",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(16, 185, 129, 0.1)",
            border: "1px solid rgba(16, 185, 129, 0.28)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#d1fae5",
          }}
        >
          :3000 &middot; next-server (PID 48210) &rarr; Freed in 0.4 ms
        </div>
      ),
    },
    {
      tag: "Docker",
      eyebrow: "Container Port Forwarding",
      title: "See which container mapped host port :8080.",
      detail:
        "PortPilot resolves com.docker.backend bindings so you can tell whether a port is held by a local binary or a running container.",
      badge: "Container Aware",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(14, 165, 233, 0.12)",
            border: "1px solid rgba(14, 165, 233, 0.3)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#bae6fd",
          }}
        >
          :8080 &rarr; docker-proxy (api-gateway:latest) &middot; Healthy
        </div>
      ),
    },
    {
      tag: "Databases",
      eyebrow: "Postgres · Redis · MySQL",
      title: "Keep local data engines visible at a glance.",
      detail:
        "Verify whether Postgres (:5432) or Redis (:6379) is actually listening before running your migration suite.",
      badge: ":5432 · :6379 · :3306",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
          }}
        >
          :5432 postgres (68 MB) &middot; :6379 redis-server (18 MB)
        </div>
      ),
    },
    {
      tag: "Orphaned PIDs",
      eyebrow: "Zombie Process Cleanup",
      title: "Catch background tasks that survived terminal close.",
      detail:
        "When a crashed test runner leaves a socket locked in the background, PortPilot flags the orphaned PID and releases it cleanly.",
      badge: "Graceful or Force Kill",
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
          Orphaned PID 51092 detected on :4000 &rarr; SIGKILL sent
        </div>
      ),
    },
  ],
  ambientPill: "Auto-Watch :3000",
  ambientTitle: "And quiet notifications when a watched port changes state.",
  ambientSub: "Appears. Freed. Gone.",
  ambientPrivacy: "100% local kernel inspection · Zero network calls",
  aboutIntroMain: "Your menu bar is faster than your terminal:",
  aboutIntroSerif: "especially when a port is locked.",
  aboutIntroTail:
    "PortPilot queries macOS proc_pidinfo directly in Swift — no shell scripts, no Electron wrapper, and no telemetry.",
  bentoDarkTitle: "Native kernel socket hooks:",
  bentoDarkMuted:
    "queries Darwin proc_pidinfo directly in C/Swift for sub-millisecond port discovery without spawning lsof.",
  bentoToggleLabel: "Watch :3000",
  bentoTogglePillOff: "Idle",
  bentoTogglePillOn: "Watching :3000",
  bentoGlassLabel: "Lives in your menu bar",
  bentoStatBig: "<1ms",
  bentoStatTitle: "Socket scan latency",
  bentoStatDesc:
    "Instant port enumeration across TCP and UDP listeners without waking your fans.",
  bentoRows: [
    { label: "Web & Node", dots: 5, val: ":3000+" },
    { label: "Databases", dots: 4, val: ":5432+" },
    { label: "Containers", dots: 3, val: ":8080+" },
  ],
  bentoTiles: [
    { icon: "⚡", label: "1-Click Kill", hot: true },
    { icon: "📌", label: "Pin Ports" },
    { icon: "🐳", label: "Docker Map" },
    { icon: "⌨️", label: "Global Hotkey" },
  ],
  bentoNumBig: "65k",
  bentoNumTitle: "TCP & UDP ports",
  bentoNumDesc:
    "Search by port number, process name, PID, or parent binary in real time.",
  specs: [
    { v: "< 1", u: "ms", l: "Direct Darwin kernel socket enumeration — never spawns slow shell subprocesses." },
    { v: "2", u: "signals", l: "Choose graceful SIGTERM first or immediate SIGKILL when a server refuses to exit." },
    { v: "~0", u: "% CPU", l: "Sleeps quietly in your menu bar until you open the popover or trigger your hotkey." },
    { v: "100", u: "% local", l: "Zero analytics, zero cloud accounts, and zero outbound network requests." },
    { v: "14+", u: "macOS", l: "Compiled natively for Apple Silicon and Intel Macs running Sonoma or newer." },
    { v: "1", u: ".dmg", l: "Drag to Applications and launch. No background root daemons required." },
  ],
  accordion: [
    {
      label: "Watchlist",
      eyebrow: "Pinned Ports",
      titleMain: "Pin your stack.",
      titleSerif: "See it at a glance.",
      desc: "Keep :3000, :5432, and :8080 pinned to the top of your popover so your core development ports are always first.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          ★ Pinned: :3000 (Next.js) &middot; :5432 (Postgres) &middot; :6379 (Redis)
        </div>
      ),
    },
    {
      label: "Signals",
      eyebrow: "Graceful vs Force",
      titleMain: "Clean shutdown,",
      titleSerif: "or instant kill.",
      desc: "Send SIGTERM to let databases flush cleanly, or hold Option to fire SIGKILL at a frozen node process immediately.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#93c5fd" }}>
          SIGTERM (15) &rarr; Graceful exit &middot; Option+Click &rarr; SIGKILL (9)
        </div>
      ),
    },
    {
      label: "Inspect",
      eyebrow: "Process Lineage",
      titleMain: "Full command path,",
      titleSerif: "never a guess.",
      desc: "Inspect the parent process, working folder, memory footprint, and launch arguments before you terminate anything.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#fde68a" }}>
          PID 48210 &middot; /Users/dev/app &middot; 142 MB RSS
        </div>
      ),
    },
  ],
  stepsHeadMain: "Set it up once.",
  stepsHeadSerif: "Never grep a PID again.",
  steps: [
    {
      num: "01.",
      title: "Drop PortPilot into Applications.",
      desc: "A single native macOS binary. Launch it once and the radar icon settles into your menu bar.",
    },
    {
      num: "02.",
      title: "Pin the ports you live on.",
      desc: "Star :3000, :5173, :5432, or any custom port range so they stay anchored at the top of your menu.",
    },
    {
      num: "03.",
      title: "Click to free a blocked port.",
      desc: "Next time a dev server crashes and locks its port, click the menu bar icon and hit Kill. Done in under a second.",
    },
    {
      num: "04.",
      title: "Copy PID or path when debugging.",
      desc: "Need the full command line or process ID? One click copies it straight to your clipboard.",
    },
  ],
  faqs: [
    {
      q: "Is PortPilot sold separately or in a bundle?",
      a: `Strictly as a standalone utility. PortPilot is a one-time ${PORTPILOT_PRICE} purchase — no bundle packs, no subscriptions, and no recurring fees.`,
    },
    {
      q: "Does PortPilot require root or sudo privileges?",
      a: "No. PortPilot inspects and terminates processes owned by your macOS user account out of the box without installing any privileged helper daemon.",
    },
    {
      q: "How is it faster than running lsof in Terminal?",
      a: "PortPilot calls macOS proc_pidinfo APIs directly in native Swift rather than spawning a shell and waiting for lsof to resolve hostnames.",
    },
    {
      q: "Does it work with Docker Desktop and OrbStack?",
      a: "Yes. PortPilot detects ports forwarded by Docker Desktop and OrbStack so you can see container-bound ports right alongside local binaries.",
    },
  ],
  priceDesc:
    "For developers who want instant control over every localhost port. One standalone purchase, lifetime updates.",
  priceFeats: [
    "Real-time TCP & UDP listening port radar",
    "One-click graceful (SIGTERM) & force (SIGKILL) termination",
    "Pinned favorite ports & instant search filter",
    "Full process command path, PID & memory inspector",
    "Docker & OrbStack port-forward detection",
    "Global keyboard shortcut from any app",
    "No subscription, no bundles, 100% offline",
  ],
  finalTitleMain: "Reclaim localhost.",
  finalTitleSerif: "In a single click.",
  footerEyebrow: "Menu bar port control",
  footerStatementMain: "Every listening port on your Mac",
  footerStatementDim: "— Node, Postgres, Docker, Redis —",
  footerStatementTail: "visible and killable from your menu bar.",
  siblingLinks: craftSiblingLinks(['notchly', 'spaceex', 'jsonlens', 'subnetmate']),
};

export default function PortPilotSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
