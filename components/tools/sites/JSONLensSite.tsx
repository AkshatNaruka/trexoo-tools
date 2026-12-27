"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const JSONLENS_PRICE = craftProductPrice("jsonlens");

interface PayloadPreset {
  id: string;
  label: string;
  size: string;
  nodes: { key: string; val: string; type: string; path: string }[];
  swift: string;
  ts: string;
}

const PRESETS: PayloadPreset[] = [
  {
    id: "stripe",
    label: "Stripe Webhook",
    size: "1.4 MB · 18,420 nodes",
    nodes: [
      { key: "id", val: '"evt_3Q9xLm2eZvKYlo2C"', type: "String", path: "$.id" },
      { key: "type", val: '"payment_intent.succeeded"', type: "String", path: "$.type" },
      { key: "data.object.amount", val: "999", type: "Int", path: "$.data.object.amount" },
      { key: "data.object.currency", val: '"usd"', type: "String", path: "$.data.object.currency" },
      { key: "data.object.paid", val: "true", type: "Bool", path: "$.data.object.paid" },
    ],
    swift: `struct StripeWebhook: Codable, Sendable {\n  let id: String\n  let type: String\n  let data: PayloadData\n  struct PayloadData: Codable, Sendable {\n    let amount: Int\n    let currency: String\n    let paid: Bool\n  }\n}`,
    ts: `export interface StripeWebhook {\n  id: string;\n  type: "payment_intent.succeeded";\n  data: {\n    object: {\n      amount: number;\n      currency: string;\n      paid: boolean;\n    };\n  };\n}`,
  },
  {
    id: "github",
    label: "GitHub Release",
    size: "840 KB · 9,110 nodes",
    nodes: [
      { key: "tag_name", val: '"v2.4.0"', type: "String", path: "$.tag_name" },
      { key: "prerelease", val: "false", type: "Bool", path: "$.prerelease" },
      { key: "assets[0].name", val: '"JSONLens-macOS.dmg"', type: "String", path: "$.assets[0].name" },
      { key: "assets[0].size", val: "4829184", type: "Int", path: "$.assets[0].size" },
      { key: "author.login", val: '"trexoo"', type: "String", path: "$.author.login" },
    ],
    swift: `struct GitHubRelease: Codable, Sendable {\n  let tagName: String\n  let prerelease: Bool\n  let assets: [ReleaseAsset]\n  struct ReleaseAsset: Codable, Sendable {\n    let name: String\n    let size: Int\n  }\n}`,
    ts: `export interface GitHubRelease {\n  tag_name: string;\n  prerelease: boolean;\n  assets: Array<{\n    name: string;\n    size: number;\n  }>;\n}`,
  },
  {
    id: "openai",
    label: "OpenAI Stream",
    size: "4.2 MB · 62,000 nodes",
    nodes: [
      { key: "model", val: '"gpt-4o-2024-11-20"', type: "String", path: "$.model" },
      { key: "choices[0].index", val: "0", type: "Int", path: "$.choices[0].index" },
      { key: "choices[0].finish_reason", val: '"stop"', type: "String", path: "$.choices[0].finish_reason" },
      { key: "usage.prompt_tokens", val: "1420", type: "Int", path: "$.usage.prompt_tokens" },
      { key: "usage.completion_tokens", val: "388", type: "Int", path: "$.usage.completion_tokens" },
    ],
    swift: `struct ChatCompletion: Codable, Sendable {\n  let model: String\n  let choices: [Choice]\n  let usage: TokenUsage\n  struct TokenUsage: Codable, Sendable {\n    let promptTokens: Int\n    let completionTokens: Int\n  }\n}`,
    ts: `export interface ChatCompletion {\n  model: string;\n  choices: Array<{ index: number; finish_reason: string }>;\n  usage: { prompt_tokens: number; completion_tokens: number };\n}`,
  },
];

function JSONLensStage() {
  const [presetId, setPresetId] = useState("stripe");
  const [mode, setMode] = useState<"swift" | "ts">("swift");
  const [selectedPath, setSelectedPath] = useState("$.data.object.amount");

  const preset = PRESETS.find((p) => p.id === presetId) ?? PRESETS[0];

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      {/* Top Toolbar */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetId(p.id);
                setSelectedPath(p.nodes[0].path);
              }}
              style={{
                background: presetId === p.id ? "#2997FF" : "rgba(255,255,255,0.06)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "5px 13px",
                fontSize: 12,
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          {(["swift", "ts"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              style={{
                background: mode === m ? "rgba(99, 102, 241, 0.22)" : "rgba(255,255,255,0.04)",
                color: mode === m ? "#c7d2fe" : "rgba(255,255,255,0.6)",
                border: mode === m
                  ? "1px solid rgba(99, 102, 241, 0.5)"
                  : "1px solid rgba(255,255,255,0.08)",
                borderRadius: 99,
                padding: "4px 12px",
                fontSize: 11.5,
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {m === "swift" ? "Swift Codable" : "TypeScript"}
            </button>
          ))}
        </div>
      </div>

      {/* Split Pane Tree + Generated Code */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.15fr 1fr",
          gap: 12,
        }}
      >
        {/* Left Tree Inspector */}
        <div
          style={{
            borderRadius: 12,
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: 12,
            display: "grid",
            gap: 6,
          }}
        >
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.45)",
              display: "flex",
              justifyContent: "space-between",
              marginBottom: 4,
            }}
          >
            <span>TREE NODES (CLICK TO QUERY PATH)</span>
            <span>{preset.size}</span>
          </div>
          {preset.nodes.map((n) => {
            const active = selectedPath === n.path;
            return (
              <div
                key={n.path}
                onClick={() => setSelectedPath(n.path)}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "8px 10px",
                  borderRadius: 9,
                  background: active ? "rgba(99, 102, 241, 0.16)" : "rgba(0,0,0,0.22)",
                  border: active
                    ? "1px solid rgba(99, 102, 241, 0.45)"
                    : "1px solid transparent",
                  cursor: "pointer",
                  fontFamily: "var(--mono)",
                  fontSize: 12,
                }}
              >
                <span style={{ color: "#e0e7ff" }}>{n.key}</span>
                <span style={{ color: "#a5b4fc" }}>{n.val}</span>
              </div>
            );
          })}
        </div>

        {/* Right Code Synthesis */}
        <div
          style={{
            borderRadius: 12,
            background: "rgba(0,0,0,0.38)",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: 14,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <pre
            style={{
              margin: 0,
              fontFamily: "var(--mono)",
              fontSize: 11.5,
              lineHeight: 1.55,
              color: "#c7d2fe",
              overflowX: "auto",
            }}
          >
            {mode === "swift" ? preset.swift : preset.ts}
          </pre>
          <div
            style={{
              marginTop: 12,
              paddingTop: 8,
              borderTop: "1px solid rgba(255,255,255,0.07)",
              display: "flex",
              justifyContent: "space-between",
              fontSize: 11.5,
              fontFamily: "var(--mono)",
              color: "#818cf8",
            }}
          >
            <span>JSONPath: {selectedPath}</span>
            <span>Parsed in 1.8 ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "jsonlens",
  name: "JSONLens",
  glyph: "{ }",
  price: JSONLENS_PRICE,
  downloadUrl: downloadUrlFor("jsonlens"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f4f5f9",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#e9ebf4",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(99, 102, 241, 0.35)",
    "--stage-glow-2": "rgba(168, 85, 247, 0.24)",
    "--stage-bg-1": "#0f1126",
    "--stage-bg-2": "#070814",
  } as React.CSSProperties,
  eyebrow: "Native Swift JSON Tree & Codable Studio",
  heroTitleMain: "Read ten-megabyte payloads",
  heroTitleSerif: "like a book.",
  heroSub:
    "Stop pasting confidential API responses into sketchy web formatters. JSONLens opens massive JSON files at 60fps, queries paths live, and generates Swift Codable structs in one click.",
  heroNote: `macOS 14+ · SIMD Swift Parser · One-time ${JSONLENS_PRICE} purchase, no subscription`,
  menubarLeft: ["File", "Tree", "JSONPath", "Synthesize"],
  menubarStatus: "SIMD Parser · 60fps",
  windowTitle: "JSONLens — Inspector & Struct Synthesis",
  windowBadge: "Zero-Allocation Tree",
  heroStage: <JSONLensStage />,
  statementMain: "Your production payloads don’t belong in a browser tab.",
  statementSerif: "Inspect them locally at native speed.",
  statementDim: "Even when they’re 50 MB.",
  ticker: [
    `One-time purchase (${JSONLENS_PRICE})`,
    "50 MB+ payload support",
    "Instant JSONPath query",
    "Swift Codable synthesis",
    "TypeScript & Zod export",
    "100% offline privacy",
    "Clipboard auto-format",
  ],
  sceneEyebrow: "Built for API engineers",
  sceneTitleMain: "Paste raw chaos.",
  sceneTitleSerif: "See clean structure.",
  sceneSub:
    "Whether it’s a minified webhook log, an escaped string inside an error trace, or a multi-megabyte database dump, JSONLens untangles it immediately.",
  scenes: [
    {
      tag: "JSONPath",
      eyebrow: "Live Query Bar",
      title: "Filter 50,000 nested objects as fast as you type.",
      detail:
        "Type $.data.items[?(@.status=='failed')] and watch matching nodes illuminate across the tree in real time.",
      badge: "Sub-2ms Evaluation",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(99, 102, 241, 0.14)",
            border: "1px solid rgba(99, 102, 241, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#e0e7ff",
          }}
        >
          Query: $.data.object.amount &rarr; 999 (Int) &middot; Copied path
        </div>
      ),
    },
    {
      tag: "Swift Codable",
      eyebrow: "Instant Type Synthesis",
      title: "Turn any JSON response into production Swift or TypeScript.",
      detail:
        "Automatically infers optional fields, snake_case CodingKeys, ISO dates, and nested structs ready to paste into Xcode.",
      badge: "Swift 6 Sendable",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(168, 85, 247, 0.14)",
            border: "1px solid rgba(168, 85, 247, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#f3e8ff",
          }}
        >
          struct Response: Codable, Sendable &#123; let id: String; let amount: Int &#125;
        </div>
      ),
    },
    {
      tag: "Unescape",
      eyebrow: "Log Line Cleaner",
      title: "Unwrap stringified JSON buried inside CloudWatch or Datadog logs.",
      detail:
        "Paste an escaped JSON string with backslashes and newlines — JSONLens strips the wrapper and formats the inner tree automatically.",
      badge: "Auto-Unescape",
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
          &quot;&#123;\&quot;ok\&quot;:true&#125;&quot; &rarr; &#123; &quot;ok&quot;: true &#125;
        </div>
      ),
    },
    {
      tag: "Large Files",
      eyebrow: "Virtualized OutlineView",
      title: "Open 100 MB .json and .jsonl files without freezing your Mac.",
      detail:
        "Backed by a virtualized native tree that only renders visible rows, keeping memory flat and scrolling at 120Hz ProMotion.",
      badge: "120Hz ProMotion",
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
          84.6 MB dump.json &middot; 1.2M nodes &middot; Opened in 42 ms
        </div>
      ),
    },
  ],
  ambientPill: "⌘⇧J Quick Paste",
  ambientTitle: "Copy JSON anywhere, press your hotkey, and inspect.",
  ambientSub: "No browser tab. No cloud leak.",
  ambientPrivacy: "Zero network permissions · Safe for production tokens",
  aboutIntroMain: "Web-based JSON viewers choke on large files:",
  aboutIntroSerif: "and put customer data in third-party browsers.",
  aboutIntroTail:
    "JSONLens is a pure Swift macOS app with zero network permissions, built to make exploring complex payloads effortless.",
  bentoDarkTitle: "Virtualized tree engine:",
  bentoDarkMuted:
    "expands and searches ratusan of thousands of JSON nodes at 120fps without browser DOM lag.",
  bentoToggleLabel: "Auto-Unescape",
  bentoTogglePillOff: "Strict JSON",
  bentoTogglePillOn: "Unescape Logs On",
  bentoGlassLabel: "Instant Swift & TS structs",
  bentoStatBig: "50MB+",
  bentoStatTitle: "Payloads opened smoothly",
  bentoStatDesc:
    "Memory-mapped parsing handles massive API dumps and NDJSON streams with ease.",
  bentoRows: [
    { label: "Swift Structs", dots: 5, val: "Codable" },
    { label: "TypeScript", dots: 5, val: "Interfaces" },
    { label: "JSONPath", dots: 4, val: "Live" },
  ],
  bentoTiles: [
    { icon: "{ }", label: "Tree View", hot: true },
    { icon: "⚡", label: "Swift Gen" },
    { icon: "🔍", label: "JSONPath" },
    { icon: "🧹", label: "Unescape" },
  ],
  bentoNumBig: "1.8ms",
  bentoNumTitle: "Parse & format time",
  bentoNumDesc:
    "For typical 1 MB API payloads on Apple Silicon.",
  specs: [
    { v: "120", u: "fps", l: "Native virtualized tree view that never stutters on deeply nested arrays." },
    { v: "3", u: "targets", l: "Synthesizes Swift Codable, TypeScript interfaces, and Zod schemas." },
    { v: "0", u: "packets", l: "Sandboxed offline binary — safe for JWTs, PII, and financial webhooks." },
    { v: "100", u: "MB+", l: "Streams and indexes massive .json and .jsonl files without tab crashes." },
    { v: "14+", u: "macOS", l: "Universal Apple Silicon & Intel build for macOS Sonoma and newer." },
    { v: JSONLENS_PRICE, u: "once", l: "Standalone lifetime license. Less than a single cup of coffee." },
  ],
  accordion: [
    {
      label: "Tree",
      eyebrow: "Collapsible Hierarchy",
      titleMain: "Fold ten levels",
      titleSerif: "with a keystroke.",
      desc: "Navigate arrays and objects with arrow keys, see item counts inline, and copy any key path or sub-object immediately.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#a5b4fc" }}>
          ▼ data (Object · 14 keys) &rarr; ▼ items (Array · 240 elements)
        </div>
      ),
    },
    {
      label: "Codegen",
      eyebrow: "Model Generator",
      titleMain: "Paste JSON.",
      titleSerif: "Copy Swift.",
      desc: "Generate clean, idiomatic Swift 6 Codable structs or TypeScript interfaces with camelCase mapping handled for you.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#c4b5fd" }}>
          enum CodingKeys: String, CodingKey &#123; case createdAt = &quot;created_at&quot; &#125;
        </div>
      ),
    },
    {
      label: "Query",
      eyebrow: "JSONPath & Filter",
      titleMain: "Pinpoint the needle",
      titleSerif: "in 100,000 lines.",
      desc: "Filter by key name, value type, or full JSONPath expression and export the filtered subset as a new file.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          $.orders[?(@.total &gt; 500)].customer.email &rarr; 12 matches
        </div>
      ),
    },
  ],
  stepsHeadMain: "Copy. Paste.",
  stepsHeadSerif: "Understand.",
  steps: [
    {
      num: "01.",
      title: "Paste from clipboard or drop a .json file.",
      desc: "JSONLens validates, pretty-prints, and builds a collapsible tree in milliseconds — even if the input was minified or escaped.",
    },
    {
      num: "02.",
      title: "Click any node to copy its path.",
      desc: "Grab the exact dot-notation or bracket JSONPath expression to drop directly into your application code.",
    },
    {
      num: "03.",
      title: "Switch to the Codegen pane.",
      desc: "Instantly copy ready-to-compile Swift Codable structs or TypeScript interfaces inferred from your payload.",
    },
    {
      num: "04.",
      title: "Keep your production data offline.",
      desc: "Close the window knowing your customer payloads and auth tokens never left your Mac’s RAM.",
    },
  ],
  faqs: [
    {
      q: "Is JSONLens sold as a one-time standalone tool?",
      a: `Yes. JSONLens is ${JSONLENS_PRICE} once for a lifetime license. There are no subscriptions and no bundle packs.`,
    },
    {
      q: "Can JSONLens handle malformed or escaped JSON strings?",
      a: "Yes. JSONLens includes an auto-unescape engine for stringified log lines and pinpoints the exact line and column of syntax errors.",
    },
    {
      q: "Does it support .jsonl / NDJSON files?",
      a: "Yes. Multi-line JSON streams and .jsonl logs open cleanly as an indexed array of records.",
    },
    {
      q: "Is any payload data ever sent over the network?",
      a: "Never. JSONLens is strictly offline with zero network entitlements, making it safe for sensitive production payloads.",
    },
  ],
  priceDesc:
    `A fast, private, native JSON inspector and model generator for macOS. Pay ${JSONLENS_PRICE} once, own it forever.`,
  priceFeats: [
    "60fps virtualized JSON & NDJSON tree inspector",
    "Live JSONPath query & key/value search bar",
    "Instant Swift Codable & TypeScript interface generator",
    "One-click log unescaping & minification",
    "Exact syntax error line & character diagnostics",
    "100% offline sandbox — safe for sensitive data",
    `One-time ${JSONLENS_PRICE} standalone purchase`,
  ],
  finalTitleMain: "See inside every payload.",
  finalTitleSerif: "Without the browser lag.",
  footerEyebrow: "Native JSON inspector",
  footerStatementMain: "Every API response and log payload",
  footerStatementDim: "— formatted, queried, and typed —",
  footerStatementTail: "locally on your Mac.",
  siblingLinks: craftSiblingLinks(["textdiff", "hashcheck", "notchly", "portpilot"]),
};

export default function JSONLensSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
