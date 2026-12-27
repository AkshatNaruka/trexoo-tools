"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const TEXTDIFF_PRICE = craftProductPrice("textdiff");

interface DiffPreset {
  id: string;
  label: string;
  stats: string;
  leftLines: { num: number; text: string; removed?: boolean }[];
  rightLines: { num: number; text: string; added?: boolean }[];
}

const PRESETS: DiffPreset[] = [
  {
    id: "swift",
    label: "Swift Actor Refactor",
    stats: "+3 additions · -3 removals · 0.6 ms",
    leftLines: [
      { num: 12, text: "final class SessionStore {" },
      { num: 13, text: "  private let queue = DispatchQueue(label: \"store\")", removed: true },
      { num: 14, text: "  private var tokens: [String: String] = [:]" },
      { num: 15, text: "  func save(_ token: String, for id: String) {", removed: true },
      { num: 16, text: "    queue.sync { tokens[id] = token }", removed: true },
      { num: 17, text: "  }" },
      { num: 18, text: "}" },
    ],
    rightLines: [
      { num: 12, text: "actor SessionStore {", added: true },
      { num: 13, text: "  private var tokens: [String: String] = [:]" },
      { num: 14, text: "  func save(_ token: String, for id: String) {", added: true },
      { num: 15, text: "    tokens[id] = token", added: true },
      { num: 16, text: "  }" },
      { num: 17, text: "}" },
    ],
  },
  {
    id: "nginx",
    label: "Production Nginx Config",
    stats: "+2 additions · -2 removals · 0.4 ms",
    leftLines: [
      { num: 40, text: "server {" },
      { num: 41, text: "  listen 443 ssl;" },
      { num: 42, text: "  ssl_protocols TLSv1.1 TLSv1.2;", removed: true },
      { num: 43, text: "  keepalive_timeout 30s;", removed: true },
      { num: 44, text: "  proxy_pass http://127.0.0.1:3000;" },
      { num: 45, text: "}" },
    ],
    rightLines: [
      { num: 40, text: "server {" },
      { num: 41, text: "  listen 443 ssl http2;" },
      { num: 42, text: "  ssl_protocols TLSv1.2 TLSv1.3;", added: true },
      { num: 43, text: "  keepalive_timeout 65s;", added: true },
      { num: 44, text: "  proxy_pass http://127.0.0.1:3000;" },
      { num: 45, text: "}" },
    ],
  },
  {
    id: "legal",
    label: "SaaS Contract Clause",
    stats: "+2 additions · -2 removals · 0.5 ms",
    leftLines: [
      { num: 8, text: "Section 4.2 — Liability Cap" },
      { num: 9, text: "Vendor total liability shall not exceed", removed: true },
      { num: 10, text: "three (3) months of prior subscription fees.", removed: true },
      { num: 11, text: "Both parties agree to mutual indemnification." },
    ],
    rightLines: [
      { num: 8, text: "Section 4.2 — Liability Cap" },
      { num: 9, text: "Vendor total aggregate liability shall not exceed", added: true },
      { num: 10, text: "twelve (12) months of preceding fees paid.", added: true },
      { num: 11, text: "Both parties agree to mutual indemnification." },
    ],
  },
];

function TextDiffStage() {
  const [presetId, setPresetId] = useState("swift");
  const [viewMode, setViewMode] = useState<"split" | "unified">("split");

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
              onClick={() => setPresetId(p.id)}
              style={{
                background: presetId === p.id ? "#10b981" : "rgba(255,255,255,0.06)",
                color: presetId === p.id ? "#04160f" : "rgba(255,255,255,0.75)",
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

        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ fontSize: 11.5, color: "rgba(255,255,255,0.5)", fontFamily: "var(--mono)" }}>
            {preset.stats}
          </span>
          {(["split", "unified"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setViewMode(m)}
              style={{
                background: viewMode === m ? "rgba(255,255,255,0.14)" : "rgba(255,255,255,0.04)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "4px 11px",
                fontSize: 11.5,
                fontWeight: 650,
                cursor: "pointer",
                textTransform: "capitalize",
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Diff Canvas */}
      {viewMode === "split" ? (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {/* Left Pane */}
          <div
            style={{
              borderRadius: 12,
              background: "rgba(0,0,0,0.35)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: 12,
              fontFamily: "var(--mono)",
              fontSize: 12,
            }}
          >
            <div style={{ fontSize: 10.5, color: "#fda4af", marginBottom: 8 }}>
              — ORIGINALBUFFER A
            </div>
            {preset.leftLines.map((l) => (
              <div
                key={l.num}
                style={{
                  display: "flex",
                  gap: 10,
                  padding: "4px 8px",
                  borderRadius: 6,
                  background: l.removed ? "rgba(244, 63, 94, 0.16)" : "transparent",
                  color: l.removed ? "#fecdd3" : "rgba(255,255,255,0.68)",
                }}
              >
                <span style={{ opacity: 0.4, width: 22 }}>{l.num}</span>
                <span>{l.removed ? `- ${l.text}` : `  ${l.text}`}</span>
              </div>
            ))}
          </div>

          {/* Right Pane */}
          <div
            style={{
              borderRadius: 12,
              background: "rgba(0,0,0,0.35)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: 12,
              fontFamily: "var(--mono)",
              fontSize: 12,
            }}
          >
            <div style={{ fontSize: 10.5, color: "#6ee7b7", marginBottom: 8 }}>
              + MODIFIED BUFFER B
            </div>
            {preset.rightLines.map((r) => (
              <div
                key={r.num}
                style={{
                  display: "flex",
                  gap: 10,
                  padding: "4px 8px",
                  borderRadius: 6,
                  background: r.added ? "rgba(16, 185, 129, 0.16)" : "transparent",
                  color: r.added ? "#a7f3d0" : "rgba(255,255,255,0.68)",
                }}
              >
                <span style={{ opacity: 0.4, width: 22 }}>{r.num}</span>
                <span>{r.added ? `+ ${r.text}` : `  ${r.text}`}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div
          style={{
            borderRadius: 12,
            background: "rgba(0,0,0,0.35)",
            border: "1px solid rgba(255,255,255,0.08)",
            padding: 12,
            fontFamily: "var(--mono)",
            fontSize: 12,
          }}
        >
          {preset.leftLines
            .filter((l) => l.removed)
            .map((l) => (
              <div
                key={`rem-${l.num}`}
                style={{
                  padding: "4px 8px",
                  borderRadius: 6,
                  background: "rgba(244, 63, 94, 0.16)",
                  color: "#fecdd3",
                  marginBottom: 4,
                }}
              >
                - {l.text}
              </div>
            ))}
          {preset.rightLines
            .filter((r) => r.added)
            .map((r) => (
              <div
                key={`add-${r.num}`}
                style={{
                  padding: "4px 8px",
                  borderRadius: 6,
                  background: "rgba(16, 185, 129, 0.16)",
                  color: "#a7f3d0",
                  marginBottom: 4,
                }}
              >
                + {r.text}
              </div>
            ))}
        </div>
      )}
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "textdiff",
  name: "TextDiff",
  glyph: "⇄",
  price: TEXTDIFF_PRICE,
  downloadUrl: downloadUrlFor("textdiff"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f6f5f2",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#eceae4",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(16, 185, 129, 0.3)",
    "--stage-glow-2": "rgba(244, 63, 94, 0.25)",
    "--stage-bg-1": "#15141a",
    "--stage-bg-2": "#09080c",
  } as React.CSSProperties,
  eyebrow: "Native Myers Diff & Manuscript Comparison Studio",
  heroTitleMain: "Spot the exact character",
  heroTitleSerif: "that changed.",
  heroSub:
    "Compare two code snippets, config files, SQL dumps, or contract drafts without staging temporary git commits or pasting private text into a browser.",
  heroNote: `macOS 14+ · Native Myers O(ND) Engine · One-time ${TEXTDIFF_PRICE} purchase, no subscription`,
  menubarLeft: ["Compare", "View", "Whitespace", "Merge"],
  menubarStatus: "Split & Inline · Token Diff",
  windowTitle: "TextDiff — Side-by-Side Comparison Studio",
  windowBadge: "Character-Level Precision",
  heroStage: <TextDiffStage />,
  statementMain: "You shouldn’t need a git repository just to compare two blocks of text.",
  statementSerif: "Paste left. Paste right. See the truth.",
  statementDim: "Down to the single comma.",
  ticker: [
    `One-time purchase (${TEXTDIFF_PRICE})`,
    "Side-by-side & unified views",
    "Character & word-level diff",
    "Ignore whitespace & case toggle",
    "1-click hunk merge",
    "Unified .patch export",
    "100% offline privacy",
  ],
  sceneEyebrow: "Built for code, configs & prose",
  sceneTitleMain: "Two buffers.",
  sceneTitleSerif: "Zero blind spots.",
  sceneSub:
    "Whether you are comparing staging vs. production .env files, reviewing a refactored Swift function, or checking redlines in a legal agreement, TextDiff highlights only what matters.",
  scenes: [
    {
      tag: "Token Precision",
      eyebrow: "Sub-Line Highlighting",
      title: "See the exact word or number changed inside a 200-character line.",
      detail:
        "Line-only diffs force you to hunt for the edit. TextDiff highlights the exact altered characters within modified lines.",
      badge: "Character & Word Diff",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(16, 185, 129, 0.12)",
            border: "1px solid rgba(16, 185, 129, 0.3)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#d1fae5",
          }}
        >
          keepalive_timeout <span style={{ color: "#fda4af", textDecoration: "line-through" }}>30s</span>{" "}
          <span style={{ color: "#6ee7b7", fontWeight: 700 }}>65s</span>;
        </div>
      ),
    },
    {
      tag: "Whitespace",
      eyebrow: "Noise Suppression",
      title: "Ignore indentation, CRLF line endings, or case differences.",
      detail:
        "One toggle strips away formatter noise so you can verify whether a 500-line diff actually changed any logic.",
      badge: "Ignore CRLF / Spaces",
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
          412 formatting lines hidden &rarr; 2 semantic changes remaining
        </div>
      ),
    },
    {
      tag: "Hunk Merge",
      eyebrow: "Interactive Resolution",
      title: "Push individual changes left or right with a single click.",
      detail:
        "Cherry-pick specific lines from Buffer A into Buffer B and copy the merged result straight to your clipboard.",
      badge: "1-Click Cherry-Pick",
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
          Hunk #2 accepted into Buffer B &middot; Ready to copy
        </div>
      ),
    },
    {
      tag: "Prose & Legal",
      eyebrow: "Editorial Redline Mode",
      title: "Compare contract drafts, release notes, and documentation.",
      detail:
        "Switch to wrapped prose mode to review sentence-by-sentence edits in Markdown, agreements, or copywriting.",
      badge: "Word-Wrap Redline",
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
          Clause 4.2: &quot;three (3) months&quot; &rarr; &quot;twelve (12) months&quot;
        </div>
      ),
    },
  ],
  ambientPill: "Scratchpad Buffers",
  ambientTitle: "No files to save. Just two instant scratchpads ready for ⌘V.",
  ambientSub: "Paste. Compare. Merge.",
  ambientPrivacy: "100% local comparison · Safe for .env secrets & contracts",
  aboutIntroMain: "Enterprise diff suites cost $100+ and web diff tools leak your secrets:",
  aboutIntroSerif: `TextDiff gives you native clarity for ${TEXTDIFF_PRICE}.`,
  aboutIntroTail:
    "Powered by a native Swift implementation of Eugene Myers’ O(ND) diff algorithm for instant, zero-lag comparison.",
  bentoDarkTitle: "Myers O(ND) diff engine:",
  bentoDarkMuted:
    "computes minimal edit scripts across tens of thousands of lines in under a millisecond on Apple Silicon.",
  bentoToggleLabel: "Ignore Whitespace",
  bentoTogglePillOff: "Strict Byte Diff",
  bentoTogglePillOn: "Whitespace Ignored",
  bentoGlassLabel: "Split & unified comparison",
  bentoStatBig: "<1ms",
  bentoStatTitle: "Diff computation time",
  bentoStatDesc:
    "Updates live on every keystroke as you edit either the left or right pane.",
  bentoRows: [
    { label: "Character Diff", dots: 5, val: "Inline" },
    { label: "Split View", dots: 5, val: "Synced Scroll" },
    { label: "Patch Export", dots: 4, val: ".diff / .patch" },
  ],
  bentoTiles: [
    { icon: "⇄", label: "Split View", hot: true },
    { icon: "≡", label: "Unified View" },
    { icon: "␣", label: "Ignore Space" },
    { icon: "🩹", label: "Patch Export" },
  ],
  bentoNumBig: "100k",
  bentoNumTitle: "Lines compared smoothly",
  bentoNumDesc:
    "Synchronized 120Hz scrolling across huge log and config files.",
  specs: [
    { v: "< 1", u: "ms", l: "Native Swift Myers O(ND) diff calculation as you type or paste." },
    { v: "3", u: "granularities", l: "Switch seamlessly between line, word, and character-level highlighting." },
    { v: "120", u: "Hz", l: "Locked side-by-side scrolling with minimap change markers." },
    { v: "0", u: "network", l: "Strictly offline — safe for production .env files, keys, and NDAs." },
    { v: "14+", u: "macOS", l: "Universal native binary for macOS Sonoma and Sequoia." },
    { v: TEXTDIFF_PRICE, u: "once", l: "One-time standalone purchase. No subscriptions, no bundles." },
  ],
  accordion: [
    {
      label: "Split & Inline",
      eyebrow: "Flexible Layout",
      titleMain: "Side by side,",
      titleSerif: "or stacked clean.",
      desc: "Use wide split panes on your Studio Display or flip to unified inline mode on a 13-inch MacBook Air.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          ⌘1 Split Side-by-Side &middot; ⌘2 Unified Inline Stream
        </div>
      ),
    },
    {
      label: "Live Edit",
      eyebrow: "Editable Scratchpads",
      titleMain: "Edit either side.",
      titleSerif: "Watch diffs recalculate.",
      desc: "Both panes are full native text editors — tweak a line on the right and watch the red/green highlights update live.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#93c5fd" }}>
          Live recompute on keystroke &middot; Undo / Redo across merges
        </div>
      ),
    },
    {
      label: "Export",
      eyebrow: "Standard Patch Format",
      titleMain: "Generate a .patch",
      titleSerif: "in one click.",
      desc: "Export standard unified diff output ready to apply with git apply or share in an engineering ticket.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#fda4af" }}>
          @@ -41,4 +41,4 @@ server &#123; ssl_protocols TLSv1.3; &#125;
        </div>
      ),
    },
  ],
  stepsHeadMain: "Paste left.",
  stepsHeadSerif: "Paste right.",
  steps: [
    {
      num: "01.",
      title: "Paste or drop your original text on the left.",
      desc: "No need to save a file to disk first — TextDiff opens straight to two clean scratchpad panes.",
    },
    {
      num: "02.",
      title: "Paste the updated version on the right.",
      desc: "Additions glow emerald and removals glow rose, with exact changed characters highlighted inside each line.",
    },
    {
      num: "03.",
      title: "Toggle whitespace or merge individual hunks.",
      desc: "Filter out indentation noise or click the arrow between panes to accept specific changes.",
    },
    {
      num: "04.",
      title: "Copy the merged buffer or unified patch.",
      desc: "One click copies your resolved text or a standard .patch file.",
    },
  ],
  faqs: [
    {
      q: "Is TextDiff sold separately as a one-time purchase?",
      a: `Yes. TextDiff is a ${TEXTDIFF_PRICE} one-time standalone purchase — no subscriptions and no bundle packs.`,
    },
    {
      q: "Do I have to save files to disk before comparing them?",
      a: "No. TextDiff is designed around instant clipboard scratchpads so you can paste two snippets and compare them in two seconds, though you can also drop files.",
    },
    {
      q: "Can it ignore whitespace and line-ending differences?",
      a: "Yes. You can toggle Ignore Whitespace, Ignore Case, and Ignore Blank Lines at any time.",
    },
    {
      q: "Is my text ever uploaded anywhere?",
      a: "Never. TextDiff runs 100% locally in a macOS sandbox with zero network access.",
    },
  ],
  priceDesc:
    `A fast, distraction-free code and prose comparison tool for macOS. Pay ${TEXTDIFF_PRICE} once.`,
  priceFeats: [
    "Side-by-side split & unified inline diff views",
    "Character, word & line-level change highlighting",
    "Instant clipboard scratchpads + drag-and-drop file support",
    "One-click Ignore Whitespace, Case & CRLF toggles",
    "Interactive hunk-by-hunk merge arrows",
    "Standard unified .patch / .diff export",
    `One-time ${TEXTDIFF_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "See every change clearly.",
  finalTitleSerif: `Own TextDiff for ${TEXTDIFF_PRICE}.`,
  footerEyebrow: "Native macOS comparison studio",
  footerStatementMain: "Every code snippet, config file, and draft",
  footerStatementDim: "— character by character —",
  footerStatementTail: "compared locally on your Mac.",
  siblingLinks: craftSiblingLinks(["jsonlens", "hashcheck", "notchly", "portpilot"]),
};

export default function TextDiffSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
