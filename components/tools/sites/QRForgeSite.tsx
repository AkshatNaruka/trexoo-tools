"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const QRFORGE_PRICE = craftProductPrice("qrforge");

const MATRIX_9 = [
  [1, 1, 1, 0, 1, 0, 1, 1, 1],
  [1, 0, 1, 0, 0, 1, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 1, 1],
  [0, 0, 0, 1, 0, 1, 0, 0, 0],
  [1, 0, 1, 1, 1, 0, 1, 1, 0],
  [0, 1, 0, 0, 1, 1, 0, 0, 1],
  [1, 1, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 1, 0, 0, 1, 0, 1, 0],
  [1, 1, 1, 0, 1, 1, 1, 0, 1],
];

function QRForgeStage() {
  const [payloadType, setPayloadType] = useState<"wifi" | "url" | "vcard">("wifi");
  const [shape, setShape] = useState<"squircle" | "dots" | "sharp">("squircle");
  const [fgColor, setFgColor] = useState<string>("#2997FF");

  const payloadString =
    payloadType === "wifi"
      ? "WIFI:S:Studio-5G;T:WPA;P:craft2025;;"
      : payloadType === "url"
        ? "https://trexoo.app/qrforge"
        : "BEGIN:VCARD\nFN:Alex Rivera\nORG:Trexoo Studio\nEND:VCARD";

  const radius = shape === "dots" ? 5 : shape === "squircle" ? 2.5 : 0;

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1.2fr 1fr",
          gap: 18,
          alignItems: "center",
        }}
      >
        {/* Left Controls */}
        <div style={{ display: "grid", gap: 12 }}>
          <div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.48)", marginBottom: 6 }}>
              1. PAYLOAD SCHEMA
            </div>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
              {(
                [
                  { id: "wifi", label: "Wi-Fi Auto-Join" },
                  { id: "url", label: "App Store / URL" },
                  { id: "vcard", label: "Contact vCard" },
                ] as const
              ).map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPayloadType(p.id)}
                  style={{
                    background: payloadType === p.id ? "#2997FF" : "rgba(255,255,255,0.06)",
                    color: "#fff",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 99,
                    padding: "5px 12px",
                    fontSize: 12,
                    fontWeight: 650,
                    cursor: "pointer",
                  }}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.48)", marginBottom: 6 }}>
              2. MODULE GEOMETRY &amp; INK
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
              {(["squircle", "dots", "sharp"] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setShape(s)}
                  style={{
                    background: shape === s ? "rgba(139, 92, 246, 0.24)" : "rgba(255,255,255,0.04)",
                    color: shape === s ? "#ddd6fe" : "rgba(255,255,255,0.65)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    borderRadius: 99,
                    padding: "4px 11px",
                    fontSize: 11.5,
                    fontWeight: 650,
                    cursor: "pointer",
                    textTransform: "capitalize",
                  }}
                >
                  {s}
                </button>
              ))}

              <div style={{ display: "flex", gap: 6, marginLeft: 6 }}>
                {["#2997FF", "#10b981", "#f59e0b", "#111827"].map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFgColor(c)}
                    aria-label={`Color ${c}`}
                    style={{
                      width: 22,
                      height: 22,
                      borderRadius: "50%",
                      background: c,
                      border:
                        fgColor === c ? "2px solid #ffffff" : "1px solid rgba(255,255,255,0.25)",
                      cursor: "pointer",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "9px 12px",
              borderRadius: 10,
              background: "rgba(0,0,0,0.36)",
              border: "1px solid rgba(255,255,255,0.07)",
              fontFamily: "var(--mono)",
              fontSize: 11.5,
              color: "#ddd6fe",
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {payloadString}
          </div>
        </div>

        {/* Right Live Vector QR Canvas */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: 16,
            borderRadius: 16,
            background: "#ffffff",
            boxShadow: "0 18px 40px rgba(0,0,0,0.4)",
          }}
        >
          <svg width="136" height="136" viewBox="0 0 99 99" aria-label="Live Vector QR Preview">
            {MATRIX_9.map((row, rIdx) =>
              row.map((val, cIdx) => {
                if (!val) return null;
                return (
                  <rect
                    key={`${rIdx}-${cIdx}`}
                    x={cIdx * 11 + 1}
                    y={rIdx * 11 + 1}
                    width={9.2}
                    height={9.2}
                    rx={radius}
                    fill={fgColor}
                  />
                );
              })
            )}
          </svg>
          <div
            style={{
              marginTop: 10,
              fontSize: 11,
              fontWeight: 700,
              color: "#374151",
              fontFamily: "var(--mono)",
            }}
          >
            ISO 18004 Level H &middot; Pure .SVG / .PDF
          </div>
        </div>
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "qrforge",
  name: "QRForge",
  glyph: "▣",
  price: QRFORGE_PRICE,
  downloadUrl: downloadUrlFor("qrforge"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f6f5f8",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#eceaf2",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(139, 92, 246, 0.35)",
    "--stage-glow-2": "rgba(236, 72, 153, 0.22)",
    "--stage-bg-1": "#150f28",
    "--stage-bg-2": "#080511",
  } as React.CSSProperties,
  eyebrow: "Native Vector QR & Print Badge Studio",
  heroTitleMain: "QR codes that never expire,",
  heroTitleSerif: "phone home, or blur.",
  heroSub:
    "Online QR generators sneak redirect trackers into your links and lock vector SVG downloads behind $29/month plans. QRForge crafts pure, tracker-free SVG, PDF, and 4K PNG codes offline on your Mac.",
  heroNote: `macOS 14+ · Native Vector Engine · One-time ${QRFORGE_PRICE} purchase, no subscription`,
  menubarLeft: ["Payload", "Geometry", "Logo Embed", "Export Vector"],
  menubarStatus: "Level H (30% Recovery)",
  windowTitle: "QRForge — Vector QR & Print Studio",
  windowBadge: "Zero Redirects · Pure SVG",
  heroStage: <QRForgeStage />,
  statementMain: "Never print a QR code on 5,000 boxes only to have a web service hold the link hostage.",
  statementSerif: "Encode the raw destination directly.",
  statementDim: "Forever yours.",
  ticker: [
    `One-time purchase (${QRFORGE_PRICE})`,
    "Pure Bezier .SVG & .PDF vector export",
    "Zero redirect wrappers",
    "Wi-Fi · vCard · URL · App Store",
    "Level L / M / Q / H error recovery",
    "Center brand logo embedding",
    "Batch CSV generator",
  ],
  sceneEyebrow: "Built for designers, venues & makers",
  sceneTitleMain: "Infinite print sharpness.",
  sceneTitleSerif: "Zero monthly ransom.",
  sceneSub:
    "Drop your exported QR straight into Figma, Illustrator, InDesign, or Keynote as clean vector paths that scale from a 15mm sticker to a highway billboard.",
  scenes: [
    {
      tag: "Pure Vector",
      eyebrow: "SVG · PDF · 4K PNG",
      title: "Export clean Bezier curves ready for Figma and commercial print.",
      detail:
        "No blurry raster edges. Every module is exported as mathematical vector geometry with transparent or custom backgrounds.",
      badge: "Infinite Resolution",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(139, 92, 246, 0.14)",
            border: "1px solid rgba(139, 92, 246, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#e9d5ff",
          }}
        >
          &lt;svg viewBox=&quot;0 0 256 256&quot;&gt; &middot; 4.2 KB lossless vector
        </div>
      ),
    },
    {
      tag: "Wi-Fi & vCard",
      eyebrow: "Structured Native Schemas",
      title: "Let guests join Wi-Fi or save your contact card with one camera scan.",
      detail:
        "Built-in forms for WPA3 Wi-Fi credentials, full vCard 4.0 business cards, Apple App Store links, and pre-filled SMS/mailto actions.",
      badge: "iOS & Android Native",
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
          WIFI:S:Office-5G;T:WPA;P:secret;; &rarr; Instant iOS Camera Join
        </div>
      ),
    },
    {
      tag: "Logo Embed",
      eyebrow: "30% Reed-Solomon Redundancy",
      title: "Place your app icon or brand mark dead-center safely.",
      detail:
        "With ISO 18004 Level H error correction, up to 30% of the matrix can be covered by your logo while still scanning in milliseconds.",
      badge: "Level H Redundancy",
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
          Error Correction: High (30%) &middot; Contrast Ratio: 14.2:1 (AAA)
        </div>
      ),
    },
    {
      tag: "Batch CSV",
      eyebrow: "Bulk Asset Production",
      title: "Drop a CSV of 500 product SKUs and export 500 named SVGs.",
      detail:
        "Generate an entire inventory run, event badge batch, or restaurant table set in seconds.",
      badge: "500 Codes / Sec",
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
          inventory.csv (500 rows) &rarr; 500 vector .svg files exported
        </div>
      ),
    },
  ],
  ambientPill: "WCAG Contrast Guard",
  ambientTitle: "Warns you immediately if foreground and background colors won’t scan.",
  ambientSub: "Style with confidence.",
  ambientPrivacy: "Zero middleman URLs · Your links stay direct forever",
  aboutIntroMain: "Most ‘free’ QR websites encode their own tracking URL instead of yours:",
  aboutIntroSerif: "and deactivate it after 14 days.",
  aboutIntroTail:
    "QRForge encodes your raw text, URL, or Wi-Fi credentials directly into the ISO 18004 matrix on your Mac — so your codes work forever.",
  bentoDarkTitle: "Native CoreImage & Bezier vector synthesizer:",
  bentoDarkMuted:
    "generates resolution-independent SVG and PDF paths with customizable squircle, dot, and finder-eye geometry.",
  bentoToggleLabel: "Level H (30%)",
  bentoTogglePillOff: "Standard Level M (15%)",
  bentoTogglePillOn: "High Redundancy Level H (30%)",
  bentoGlassLabel: "Print-ready vector QR studio",
  bentoStatBig: "∞",
  bentoStatTitle: "Vector print DPI",
  bentoStatDesc:
    "True mathematical SVG and PDF curves that stay razor-sharp at any physical size.",
  bentoRows: [
    { label: "Vector Export", dots: 5, val: "SVG / PDF" },
    { label: "Raster Export", dots: 5, val: "Up to 4096px" },
    { label: "Error Recovery", dots: 4, val: "Up to 30%" },
  ],
  bentoTiles: [
    { icon: "▣", label: "Pure SVG", hot: true },
    { icon: "📶", label: "Wi-Fi Card" },
    { icon: "🎨", label: "Custom Eyes" },
    { icon: "🗂", label: "Batch CSV" },
  ],
  bentoNumBig: "0",
  bentoNumTitle: "Redirect servers",
  bentoNumDesc:
    "Every QR code points straight to your destination with zero third-party hops.",
  specs: [
    { v: "3", u: "formats", l: "Export lossless .SVG, print-ready vector .PDF, or high-DPI transparent .PNG." },
    { v: "30", u: "% recovery", l: "ISO/IEC 18004 Level H Reed-Solomon error correction for logo overlays." },
    { v: "7", u: "schemas", l: "URL, Wi-Fi, vCard 4.0, Email, SMS, Geo Coordinates, and Raw Text." },
    { v: "0", u: "trackers", l: "100% direct encoding — your printed QR codes will never expire." },
    { v: "14+", u: "macOS", l: "Native Swift app built for Apple Silicon and Intel Macs." },
    { v: QRFORGE_PRICE, u: "once", l: "One-time standalone purchase. Replaces $29/mo QR subscriptions." },
  ],
  accordion: [
    {
      label: "Geometry",
      eyebrow: "Custom Module Shapes",
      titleMain: "Squircles, dots,",
      titleSerif: "or classic crisp.",
      desc: "Match your brand aesthetic with rounded squircle modules, circular dots, and custom corner finder frames.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#d8b4fe" }}>
          Module: Squircle (rx=2.5) &middot; Finder Eye: Continuous Pill
        </div>
      ),
    },
    {
      label: "Schemas",
      eyebrow: "Smart Templates",
      titleMain: "Wi-Fi & vCards",
      titleSerif: "without syntax errors.",
      desc: "Fill in clean fields for SSID, encryption, or contact details — QRForge formats the exact spec-compliant string.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          BEGIN:VCARD &middot; VERSION:4.0 &middot; FN:Alex Rivera &middot; Validated
        </div>
      ),
    },
    {
      label: "Print",
      eyebrow: "Designer Workflow",
      titleMain: "Copy SVG straight",
      titleSerif: "into Figma.",
      desc: "Press ⌘C in QRForge and ⌘V in Figma or Illustrator to paste editable vector paths immediately.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#93c5fd" }}>
          ⌘C Vector SVG &rarr; ⌘V in Figma (Editable Vector Group)
        </div>
      ),
    },
  ],
  stepsHeadMain: "Type. Style.",
  stepsHeadSerif: "Paste into Figma.",
  steps: [
    {
      num: "01.",
      title: "Choose your payload type.",
      desc: "Paste a URL or fill in the built-in Wi-Fi, vCard, or App Store template.",
    },
    {
      num: "02.",
      title: "Customize geometry, colors, and logo.",
      desc: "Pick squircle or dot modules, apply your brand hex color, and drop your logo in the center.",
    },
    {
      num: "03.",
      title: "Verify scan contrast automatically.",
      desc: "QRForge checks contrast ratio and quiet-zone margins so every phone camera scans on the first try.",
    },
    {
      num: "04.",
      title: "Export SVG, PDF, or 4K PNG.",
      desc: "Save to disk or copy raw SVG paths straight to your clipboard.",
    },
  ],
  faqs: [
    {
      q: "Will QR codes created with QRForge ever expire?",
      a: "Never. QRForge encodes your URL, Wi-Fi password, or vCard directly into the QR matrix with zero redirect servers. Once created, it works forever.",
    },
    {
      q: "Is QRForge a one-time standalone purchase?",
      a: `Yes. QRForge is ${QRFORGE_PRICE} once for a lifetime standalone license — no subscriptions and no bundle packs.`,
    },
    {
      q: "Can I paste the output directly into Figma or Adobe Illustrator?",
      a: "Yes. QRForge copies standard vector SVG markup to your clipboard so you can press ⌘V directly inside Figma, Sketch, or Illustrator.",
    },
    {
      q: "Does it work offline?",
      a: "100% offline. Sensitive Wi-Fi passwords and internal staging URLs never leave your Mac.",
    },
  ],
  priceDesc:
    `A permanent, tracker-free vector QR studio for macOS. Pay ${QRFORGE_PRICE} once and never pay a QR subscription again.`,
  priceFeats: [
    "True vector .SVG & .PDF export + 4096px transparent .PNG",
    "Direct, non-expiring encoding with zero redirect trackers",
    "Built-in Wi-Fi, vCard 4.0, URL, Email & SMS templates",
    "Custom squircle, dot & finder-eye geometry",
    "Center brand logo overlay with Level H (30%) recovery",
    "Batch CSV-to-SVG folder generator",
    `One-time ${QRFORGE_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "Craft permanent QR codes.",
  finalTitleSerif: `Own QRForge for ${QRFORGE_PRICE}.`,
  footerEyebrow: "Vector QR & badge studio",
  footerStatementMain: "Every URL, Wi-Fi network, and contact card",
  footerStatementDim: "— in pure vector SVG & PDF —",
  footerStatementTail: "crafted offline on your Mac.",
  siblingLinks: craftSiblingLinks(['imageshrink', 'images2pdf', 'margincalc', 'notchly']),
};

export default function QRForgeSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
