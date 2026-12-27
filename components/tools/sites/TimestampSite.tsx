"use client";

import React, { useState, useEffect } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const TIMESTAMP_PRICE = craftProductPrice("timestamp");

function TimestampStage() {
  const [baseSec, setBaseSec] = useState<number>(1763564460);
  const [liveMode, setLiveMode] = useState<boolean>(true);
  const [unit, setUnit] = useState<"s" | "ms">("s");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    setBaseSec(Math.floor(Date.now() / 1000));
  }, []);

  useEffect(() => {
    if (!liveMode) return;
    const id = setInterval(() => {
      setBaseSec(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(id);
  }, [liveMode]);

  const dt = new Date(baseSec * 1000);
  const displayEpoch = unit === "s" ? String(baseSec) : String(baseSec * 1000);

  const rows = [
    { k: "ISO 8601 (UTC)", v: dt.toISOString() },
    { k: "RFC 2822", v: dt.toUTCString() },
    { k: "SQL / Log UTC", v: dt.toISOString().replace("T", " ").replace(".000Z", " UTC") },
    { k: "Unix Seconds", v: `${baseSec}s (10-digit)` },
    { k: "Unix Milliseconds", v: `${baseSec * 1000}ms (13-digit)` },
  ];

  const handleCopy = (k: string, v: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(v).catch(() => {});
    }
    setCopiedKey(k);
    setTimeout(() => setCopiedKey(null), 1200);
  };

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      {/* Top Chronometer Display */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#ff5500",
              textTransform: "uppercase",
              marginBottom: 4,
            }}
          >
            {liveMode ? "● LIVE UNIX EPOCH CHRONOMETER" : "◎ PINNED SNAPSHOT"}
          </div>
          <div
            style={{
              fontSize: "clamp(26px, 3.4vw, 36px)",
              fontWeight: 800,
              fontFamily: "var(--mono)",
              letterSpacing: "-0.03em",
              color: "#fff",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {displayEpoch}
          </div>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          <button
            type="button"
            onClick={() => {
              setLiveMode(true);
              setBaseSec(Math.floor(Date.now() / 1000));
            }}
            style={{
              background: liveMode ? "#ff5500" : "rgba(255,255,255,0.06)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 99,
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            Live Now
          </button>
          <button
            type="button"
            onClick={() => {
              setLiveMode(false);
              const now = new Date();
              now.setUTCHours(0, 0, 0, 0);
              setBaseSec(Math.floor(now.getTime() / 1000));
            }}
            style={{
              background: !liveMode ? "rgba(255, 85, 0, 0.2)" : "rgba(255,255,255,0.06)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 99,
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            00:00 UTC
          </button>
          <button
            type="button"
            onClick={() => {
              setLiveMode(false);
              setBaseSec((s) => s + 86400);
            }}
            style={{
              background: "rgba(255,255,255,0.06)",
              color: "#fff",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 99,
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            +24h
          </button>
          <button
            type="button"
            onClick={() => setUnit(unit === "s" ? "ms" : "s")}
            style={{
              background: "rgba(255,255,255,0.1)",
              color: "#fdba74",
              border: "1px solid rgba(255, 85, 0, 0.35)",
              borderRadius: 99,
              padding: "5px 12px",
              fontSize: 12,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {unit === "s" ? "Unit: sec" : "Unit: ms"}
          </button>
        </div>
      </div>

      {/* Synchronized Output Formats */}
      <div style={{ display: "grid", gap: 7 }}>
        {rows.map((r) => (
          <div
            key={r.k}
            onClick={() => handleCopy(r.k, r.v)}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "9px 14px",
              borderRadius: 10,
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
              cursor: "pointer",
              fontFamily: "var(--mono)",
              fontSize: 12.5,
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.52)" }}>{r.k}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ color: "#fff", fontWeight: 600 }}>{r.v}</span>
              <span
                style={{
                  fontSize: 11,
                  color: copiedKey === r.k ? "#34d399" : "#ff5500",
                  fontWeight: 700,
                }}
              >
                {copiedKey === r.k ? "Copied ✓" : "Copy"}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "timestamp",
  name: "Timestamp",
  glyph: "⏱",
  price: TIMESTAMP_PRICE,
  downloadUrl: downloadUrlFor("timestamp"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f8f6f2",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#efeae2",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(255, 85, 0, 0.34)",
    "--stage-glow-2": "rgba(245, 158, 11, 0.24)",
    "--stage-bg-1": "#1b110b",
    "--stage-bg-2": "#0d0805",
  } as React.CSSProperties,
  eyebrow: "Horological Epoch & World Time Utility",
  heroTitleMain: "Every epoch,",
  heroTitleSerif: "translated on sight.",
  heroSub:
    "Stop opening a browser tab just to figure out what 1763564460 means. Timestamp auto-detects seconds, milliseconds, and nanoseconds from your clipboard and translates them across every timezone.",
  heroNote: `macOS 14+ · Native Menu Bar & Window · One-time ${TIMESTAMP_PRICE} purchase, no subscription`,
  menubarLeft: ["Epoch", "ISO 8601", "Timezones", "JWT exp"],
  menubarStatus: "UTC · Sub-ms Precision",
  windowTitle: "Timestamp — Horological Epoch Studio",
  windowBadge: "Auto-Scale sec / ms / ns",
  heroStage: <TimestampStage />,
  statementMain: "Logs speak in Unix seconds. Humans think in local time.",
  statementSerif: "Bridge the gap in a keystroke.",
  statementDim: "Without DST math in your head.",
  ticker: [
    `One-time purchase (${TIMESTAMP_PRICE})`,
    "Auto sec / ms / µs / ns detection",
    "ISO 8601 & RFC 3339",
    "Multi-timezone horizon",
    "JWT iat & exp inspector",
    "Menu bar live epoch clock",
    "100% offline native Swift",
  ],
  sceneEyebrow: "Built for distributed systems",
  sceneTitleMain: "From raw log integer,",
  sceneTitleSerif: "to human time.",
  sceneSub:
    "Whether you are triaging a production outage across three continents or checking when a JWT expires, Timestamp gives you the exact answer immediately.",
  scenes: [
    {
      tag: "Auto-Scale",
      eyebrow: "10, 13, 16, or 19 Digits",
      title: "Never guess whether a timestamp is seconds or milliseconds.",
      detail:
        "Paste 1763564460 (Unix s), 1763564460000 (JS ms), or 1763564460000000000 (Go ns) — Timestamp detects the precision automatically.",
      badge: "s · ms · µs · ns",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(255, 85, 0, 0.14)",
            border: "1px solid rgba(255, 85, 0, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#fed7aa",
          }}
        >
          1763564460000 (13-digit ms) &rarr; 2025-11-19T15:01:00.000Z
        </div>
      ),
    },
    {
      tag: "World Horizon",
      eyebrow: "Pinned IANA Zones",
      title: "Compare UTC, San Francisco, New York, London, and Tokyo side by side.",
      detail:
        "See what time a deployment happened for both your server in us-east-1 and your customer in Europe/Berlin.",
      badge: "DST Aware",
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
          UTC 15:01 &middot; SFO 07:01 &middot; NYC 10:01 &middot; TYO 00:01 (+1d)
        </div>
      ),
    },
    {
      tag: "JWT Tokens",
      eyebrow: "Auth Token Expiry",
      title: "Check iat, nbf, and exp claims in one glance.",
      detail:
        "Paste an expiry integer or full token payload to see whether a session expired 4 minutes ago or is valid for 6 more days.",
      badge: "Relative Delta",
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
          exp: 1763650860 &rarr; Valid (expires in 23h 59m 42s)
        </div>
      ),
    },
    {
      tag: "Snap Presets",
      eyebrow: "Database Query Builder",
      title: "Grab start-of-day, end-of-month, or -7d epochs for SQL queries.",
      detail:
        "One click copies the exact Unix boundary for ‘Today 00:00 UTC’ or ‘7 days ago’ ready to paste into Postgres or ClickHouse.",
      badge: "1-Click SQL Bounds",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(245, 158, 11, 0.14)",
            border: "1px solid rgba(245, 158, 11, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#fde68a",
          }}
        >
          WHERE created_at &gt;= 1763510400 AND created_at &lt; 1763596800
        </div>
      ),
    },
  ],
  ambientPill: "Menu Bar Ticker",
  ambientTitle: "Keep the current Unix epoch ticking quietly in your menu bar.",
  ambientSub: "Click. Copy. Paste.",
  ambientPrivacy: "Native Foundation Calendar · Zero network calls",
  aboutIntroMain: "Time conversion is the most common five-second interruption in engineering:",
  aboutIntroSerif: "so we made it take half a second.",
  aboutIntroTail:
    "Timestamp sits in your macOS menu bar and Dock, translating epochs and ISO strings the moment you copy them.",
  bentoDarkTitle: "Precision radix detection:",
  bentoDarkMuted:
    "automatically distinguishes 10-digit seconds, 13-digit milliseconds, 16-digit microseconds, and 19-digit nanoseconds.",
  bentoToggleLabel: "24-Hour UTC",
  bentoTogglePillOff: "Local 12h",
  bentoTogglePillOn: "ISO 8601 UTC",
  bentoGlassLabel: "Horological clarity on macOS",
  bentoStatBig: "4",
  bentoStatTitle: "Precision scales",
  bentoStatDesc:
    "Seconds, milliseconds, microseconds, and nanoseconds converted bidirectionally.",
  bentoRows: [
    { label: "Unix Seconds", dots: 5, val: "10-digit" },
    { label: "JS Millis", dots: 5, val: "13-digit" },
    { label: "Go Nanos", dots: 4, val: "19-digit" },
  ],
  bentoTiles: [
    { icon: "⏱", label: "Live Epoch", hot: true },
    { icon: "🌍", label: "World Zones" },
    { icon: "📋", label: "ISO 8601" },
    { icon: "🔐", label: "JWT Expiry" },
  ],
  bentoNumBig: "400+",
  bentoNumTitle: "IANA timezones",
  bentoNumDesc:
    "Full historical and future Daylight Saving Time transition rules built in.",
  specs: [
    { v: "4", u: "scales", l: "Automatic detection for s, ms, µs, and ns integer timestamps." },
    { v: "400+", u: "zones", l: "Backed by macOS ICU / IANA timezone database with full DST accuracy." },
    { v: "6", u: "formats", l: "ISO 8601, RFC 2822, RFC 3339, SQL UTC, Relative, and custom strftime." },
    { v: "0", u: "cloud", l: "Runs 100% locally — never sends log lines or JWT claims to a web server." },
    { v: "14+", u: "macOS", l: "Lightweight native Swift app for Apple Silicon and Intel Macs." },
    { v: TIMESTAMP_PRICE, u: "once", l: "Standalone lifetime purchase. Our most impulse-friendly developer tool." },
  ],
  accordion: [
    {
      label: "Detect",
      eyebrow: "Clipboard Sense",
      titleMain: "Copy an integer.",
      titleSerif: "Read the date.",
      desc: "Open Timestamp with a timestamp on your clipboard and every formatted representation is already waiting for you.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#fdba74" }}>
          Clipboard: 1763564460 &rarr; Wed, 19 Nov 2025 15:01:00 UTC
        </div>
      ),
    },
    {
      label: "Zones",
      eyebrow: "Multi-Region Strip",
      titleMain: "Align every office",
      titleSerif: "on one timeline.",
      desc: "Pin your team’s cities and scrub forward or backward in hours to see the exact local time everywhere at once.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#93c5fd" }}>
          SFO 07:01 &middot; LON 15:01 &middot; BLR 20:31 &middot; SYD 02:01
        </div>
      ),
    },
    {
      label: "Boundaries",
      eyebrow: "Epoch Presets",
      titleMain: "Snap to midnight",
      titleSerif: "in one click.",
      desc: "Generate exact start-of-day, start-of-week, or start-of-month Unix integers for database queries and log filters.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          Start of UTC Day &rarr; 1763510400 &middot; End of UTC Day &rarr; 1763596799
        </div>
      ),
    },
  ],
  stepsHeadMain: "Copy. Glance.",
  stepsHeadSerif: "Paste.",
  steps: [
    {
      num: "01.",
      title: "Copy any epoch or ISO date string.",
      desc: "Grab a raw integer from Datadog, Postgres, or a JWT payload.",
    },
    {
      num: "02.",
      title: "Click the Timestamp icon in your menu bar.",
      desc: "Timestamp immediately parses your clipboard and displays UTC, Local, and relative time.",
    },
    {
      num: "03.",
      title: "Step forward or snap to midnight.",
      desc: "Use the quick offset pills (+1h, +24h, 00:00 UTC) when constructing time-window queries.",
    },
    {
      num: "04.",
      title: "Click any format row to copy.",
      desc: "Copy ISO 8601, RFC 2822, SQL UTC, or milliseconds straight back to your clipboard.",
    },
  ],
  faqs: [
    {
      q: "Is Timestamp a one-time standalone purchase?",
      a: `Yes. Timestamp is ${TIMESTAMP_PRICE} once for a lifetime standalone license — no subscriptions and no bundle packs.`,
    },
    {
      q: "Does it handle 13-digit JavaScript milliseconds and 19-digit Go nanoseconds?",
      a: "Yes. Timestamp inspects digit length and magnitude automatically so you never have to strip trailing zeros.",
    },
    {
      q: "Can I convert a human date back into a Unix timestamp?",
      a: "Yes. Type or pick any date, time, and timezone to generate the exact Unix seconds and milliseconds immediately.",
    },
    {
      q: "Does it work offline?",
      a: "100% offline. It uses macOS’s native ICU calendar and timezone database.",
    },
  ],
  priceDesc:
    `A permanent, horologically clean Unix epoch & timezone converter for macOS. Just ${TIMESTAMP_PRICE} once.`,
  priceFeats: [
    "Automatic s / ms / µs / ns epoch scale detection",
    "Bidirectional Unix integer <-> human date conversion",
    "SimultaneousISO 8601, RFC 2822, SQL & Relative outputs",
    "Pinned multi-timezone world clock comparison",
    "One-click start/end of day & week SQL epoch presets",
    "Menu bar live epoch clock & instant popover",
    `One-time ${TIMESTAMP_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "Master every timezone.",
  finalTitleSerif: "For less than a coffee.",
  footerEyebrow: "Horological epoch utility",
  footerStatementMain: "Every Unix epoch and ISO timestamp",
  footerStatementDim: "— seconds, milliseconds, nanoseconds —",
  footerStatementTail: "translated across every timezone.",
  siblingLinks: craftSiblingLinks(['datecalc', 'notchly', 'jsonlens', 'portpilot']),
};

export default function TimestampSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
