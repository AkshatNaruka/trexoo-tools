"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const IMAGESHRINK_PRICE = craftProductPrice("imageshrink");

const FORMAT_STATS: Record<
  "AVIF" | "WebP" | "JPEG" | "PNG",
  { outSize: string; saved: string; time: string }
> = {
  AVIF: { outSize: "340 KB", saved: "-92.9%", time: "38 ms (Apple MediaEngine)" },
  WebP: { outSize: "460 KB", saved: "-90.4%", time: "24 ms (SIMD NEON)" },
  JPEG: { outSize: "690 KB", saved: "-85.6%", time: "18 ms (Perceptual)" },
  PNG: { outSize: "1.12 MB", saved: "-76.7%", time: "31 ms (Indexed Palette)" },
};

function ImageShrinkStage() {
  const [format, setFormat] = useState<"AVIF" | "WebP" | "JPEG" | "PNG">("AVIF");
  const [splitPos, setSplitPos] = useState<number>(54);
  const [stripExif, setStripExif] = useState<boolean>(true);

  const stat = FORMAT_STATS[format];

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      {/* Top Format & Privacy Bar */}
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
          {(["AVIF", "WebP", "JPEG", "PNG"] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setFormat(fmt)}
              style={{
                background: format === fmt ? "#f43f5e" : "rgba(255,255,255,0.06)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "5px 13px",
                fontSize: 12,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              {fmt}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button
            type="button"
            onClick={() => setStripExif(!stripExif)}
            style={{
              background: stripExif ? "rgba(16, 185, 129, 0.2)" : "rgba(255,255,255,0.06)",
              color: stripExif ? "#6ee7b7" : "rgba(255,255,255,0.6)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 99,
              padding: "4px 11px",
              fontSize: 11.5,
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            {stripExif ? "✓ GPS & EXIF Stripped" : "Keep EXIF Metadata"}
          </button>
        </div>
      </div>

      {/* Interactive Optical Before/After Curtain */}
      <div
        style={{
          position: "relative",
          height: 185,
          borderRadius: 14,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.12)",
          background:
            "radial-gradient(circle at 25% 35%, #f43f5e 0%, #7c3aed 45%, #0f172a 100%)",
          marginBottom: 12,
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          padding: 14,
        }}
      >
        {/* Left Original Badge */}
        <div
          style={{
            zIndex: 2,
            padding: "6px 12px",
            borderRadius: 99,
            background: "rgba(0,0,0,0.68)",
            backdropFilter: "blur(10px)",
            fontFamily: "var(--mono)",
            fontSize: 12,
            color: "#fff",
          }}
        >
          ORIGINAL RAW PNG &middot; 4.80 MB
        </div>

        {/* Right Compressed Badge */}
        <div
          style={{
            zIndex: 2,
            padding: "6px 12px",
            borderRadius: 99,
            background: "rgba(16, 185, 129, 0.25)",
            border: "1px solid rgba(16, 185, 129, 0.5)",
            backdropFilter: "blur(10px)",
            fontFamily: "var(--mono)",
            fontSize: 12,
            fontWeight: 700,
            color: "#ecfdf5",
          }}
        >
          {format} OUTPUT &middot; {stat.outSize} ({stat.saved})
        </div>

        {/* Vertical Split Line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${splitPos}%`,
            width: 2,
            background: "#ffffff",
            boxShadow: "0 0 16px rgba(0,0,0,0.8)",
            zIndex: 1,
          }}
        />
      </div>

      {/* Split Curtain Scrub Control */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 14,
          fontSize: 12,
          color: "rgba(255,255,255,0.65)",
          fontFamily: "var(--mono)",
        }}
      >
        <span>Scrub Loupe Curtain ({splitPos}%)</span>
        <input
          type="range"
          min={10}
          max={90}
          value={splitPos}
          onChange={(e) => setSplitPos(Number(e.target.value))}
          style={{ flex: 1, accentColor: "#f43f5e", cursor: "pointer" }}
        />
        <span style={{ color: "#fda4af" }}>{stat.time}</span>
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "imageshrink",
  name: "ImageShrink",
  glyph: "◈",
  price: IMAGESHRINK_PRICE,
  downloadUrl: downloadUrlFor("imageshrink"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f6f5f7",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#eeeaf0",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(244, 63, 94, 0.34)",
    "--stage-glow-2": "rgba(139, 92, 246, 0.24)",
    "--stage-bg-1": "#1c0e16",
    "--stage-bg-2": "#0c0609",
  } as React.CSSProperties,
  eyebrow: "Native Batch Image & Screenshot Optimizer",
  heroTitleMain: "Shrink the megabytes.",
  heroTitleSerif: "Keep every pixel.",
  heroSub:
    "Retina macOS screenshots and camera exports are 5× heavier than they need to be. ImageShrink compresses PNG, JPEG, WebP, HEIC, and AVIF up to 90% smaller right on your Mac — with zero cloud uploads.",
  heroNote: `macOS 14+ · Apple Silicon MediaEngine · One-time ${IMAGESHRINK_PRICE} purchase, no subscription`,
  menubarLeft: ["Batch", "Formats", "EXIF Privacy", "Watch Folder"],
  menubarStatus: "Saved 1.42 GB this month",
  windowTitle: "ImageShrink — Optical Compression Studio",
  windowBadge: "AVIF · WebP · MozJPEG · PNG",
  heroStage: <ImageShrinkStage />,
  statementMain: "A single 8 MB Retina screenshot slows down every page it touches.",
  statementSerif: "Make it 420 KB in thirty milliseconds.",
  statementDim: "Visually indistinguishable.",
  ticker: [
    `One-time purchase (${IMAGESHRINK_PRICE})`,
    "Up to 90% smaller files",
    "AVIF · WebP · JPEG · PNG · HEIC",
    "1-click GPS & EXIF stripper",
    "Auto-compress macOS Screenshots",
    "Batch folder drag-and-drop",
    "100% offline local engine",
  ],
  sceneEyebrow: "Built for web performance & privacy",
  sceneTitleMain: "Drop a hundred images.",
  sceneTitleSerif: "Done before you blink.",
  sceneSub:
    "Stop uploading client assets to web compressors with 20-file limits. ImageShrink processes entire asset folders locally across every Apple Silicon core.",
  scenes: [
    {
      tag: "AVIF & WebP",
      eyebrow: "Next-Gen Web Formats",
      title: "Convert heavy PNGs and JPEGs into crisp WebP and AVIF.",
      detail:
        "Hit 100/100 Lighthouse performance scores by cutting hero and blog image payloads by 80–92% without visible artifacts.",
      badge: "Up to 92% Smaller",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(244, 63, 94, 0.14)",
            border: "1px solid rgba(244, 63, 94, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#fecdd3",
          }}
        >
          hero-retina.png (4.80 MB) &rarr; hero-retina.avif (340 KB · -92.9%)
        </div>
      ),
    },
    {
      tag: "Screenshots",
      eyebrow: "Desktop Watch Folder",
      title: "Automatically shrink every macOS screenshot the moment you take it.",
      detail:
        "Point ImageShrink at your Screenshots folder and every ⌘⇧4 capture is optimized in place before you drag it into GitHub, Linear, or Slack.",
      badge: "Zero-Click Auto-Shrink",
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
          Screenshot 2025-05-12.png: 3.4 MB &rarr; 510 KB automatically
        </div>
      ),
    },
    {
      tag: "EXIF Scrubber",
      eyebrow: "Metadata & GPS Privacy",
      title: "Strip hidden GPS coordinates, camera serials, and timestamps.",
      detail:
        "Photos taken on iPhone embed exact latitude and longitude coordinates. ImageShrink scrubs sensitive EXIF tags while preserving Display P3 color profiles.",
      badge: "GPS Stripped · P3 Kept",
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
          Removed: GPSLatitude, GPSLongitude, LensSerialNumber &middot; Color: Display P3
        </div>
      ),
    },
    {
      tag: "Batch Resize",
      eyebrow: "Responsive Downscaling",
      title: "Cap maximum width at 1920px or @2x while compressing.",
      detail:
        "Drop a folder of 6000px camera RAW/JPEG exports and batch-scale them to clean 1600px web assets in one pass.",
      badge: "Scale + Compress",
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
          48 photos (6000px) &rarr; Scaled to 1920px WebP (Saved 284 MB)
        </div>
      ),
    },
  ],
  ambientPill: "Display P3 Color Safe",
  ambientTitle: "Preserves wide-gamut Apple Display P3 color profiles accurately.",
  ambientSub: "Smaller files. True colors.",
  ambientPrivacy: "100% local compression · Your photos never leave your Mac",
  aboutIntroMain: "Uploading unreleased product mocks to a web compressor:",
  aboutIntroSerif: "is a privacy risk and a workflow bottleneck.",
  aboutIntroTail:
    "ImageShrink harnesses Apple Silicon’s hardware MediaEngine and SIMD vector instructions to shrink hundreds of images locally in seconds.",
  bentoDarkTitle: "Perceptual quantization & SIMD encoders:",
  bentoDarkMuted:
    "analyzes human contrast sensitivity to discard invisible byte weight while keeping typography and gradients razor-sharp.",
  bentoToggleLabel: "Strip GPS EXIF",
  bentoTogglePillOff: "Keep All Metadata",
  bentoTogglePillOn: "GPS & Camera EXIF Stripped",
  bentoGlassLabel: "Optical before/after loupe",
  bentoStatBig: "-86%",
  bentoStatTitle: "Average byte reduction",
  bentoStatDesc:
    "Across Retina PNG screenshots, marketing JPEGs, and e-commerce product catalogs.",
  bentoRows: [
    { label: "AVIF / WebP", dots: 5, val: "Up to -92%" },
    { label: "PNG Palette", dots: 5, val: "Up to -78%" },
    { label: "MozJPEG", dots: 4, val: "Up to -84%" },
  ],
  bentoTiles: [
    { icon: "◈", label: "AVIF / WebP", hot: true },
    { icon: "📸", label: "Auto-Watcher" },
    { icon: "🛡", label: "EXIF Scrub" },
    { icon: "📐", label: "Batch Scale" },
  ],
  bentoNumBig: "0",
  bentoNumTitle: "File count limits",
  bentoNumDesc:
    "Drop 10 or 10,000 images at once — no daily quotas or cloud upload caps.",
  specs: [
    { v: "5", u: "codecs", l: "AVIF, WebP, perceptual JPEG, indexed/lossless PNG, and Apple HEIC." },
    { v: "90", u: "%+", l: "Typical size reduction when converting Retina PNGs to WebP or AVIF." },
    { v: "30", u: "ms", l: "Average hardware-accelerated compression time per image on Apple Silicon." },
    { v: "0", u: "uploads", l: "100% offline processing — safe for NDA designs and private photos." },
    { v: "14+", u: "macOS", l: "Native Swift application for macOS Sonoma and Sequoia." },
    { v: IMAGESHRINK_PRICE, u: "once", l: "One-time standalone purchase. No subscriptions, no bundles." },
  ],
  accordion: [
    {
      label: "Watch Folder",
      eyebrow: "Set & Forget",
      titleMain: "Every screenshot,",
      titleSerif: "shrunk automatically.",
      desc: "Let ImageShrink watch ~/Desktop or ~/Screenshots so every capture is already lightweight before you paste it.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          Watching ~/Desktop &middot; Auto-shrunk 14 screenshots today (-38.4 MB)
        </div>
      ),
    },
    {
      label: "Optical Loupe",
      eyebrow: "Visual Verification",
      titleMain: "Compare pixels",
      titleSerif: "at 200% zoom.",
      desc: "Drag the interactive Before/After curtain over any image to verify zero banding on gradients or UI text.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#fda4af" }}>
          SSIM Score: 0.9994 (Visually Lossless) &middot; Saved 4.46 MB
        </div>
      ),
    },
    {
      label: "Transcode",
      eyebrow: "Format Converter",
      titleMain: "HEIC to JPEG.",
      titleSerif: "PNG to WebP.",
      desc: "Convert iPhone HEIC drops into universal JPEGs or transform an entire PNG folder into modern WebP and AVIF.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#c4b5fd" }}>
          Batch: 120 .HEIC &rarr; 120 .WebP (82% Quality · Display P3)
        </div>
      ),
    },
  ],
  stepsHeadMain: "Drag. Drop.",
  stepsHeadSerif: "Ship faster.",
  steps: [
    {
      num: "01.",
      title: "Drop images or entire folders onto ImageShrink.",
      desc: "Mix PNGs, JPEGs, HEICs, and WebPs in a single batch — no file count or megabyte limits.",
    },
    {
      num: "02.",
      title: "Choose Lossless, Web Optimal, or a target format.",
      desc: "Keep original file extensions or transcode everything to WebP or AVIF in one pass.",
    },
    {
      num: "03.",
      title: "Scrub EXIF metadata automatically.",
      desc: "Strip GPS coordinates and camera serials while preserving Display P3 color accuracy.",
    },
    {
      num: "04.",
      title: "Replace in place or export to a clean suffix.",
      desc: "Save hours of bandwidth and hit top Core Web Vitals immediately.",
    },
  ],
  faqs: [
    {
      q: "Is ImageShrink a one-time standalone purchase?",
      a: `Yes. ImageShrink is ${IMAGESHRINK_PRICE} once for a lifetime standalone license — no subscriptions and no bundle packs.`,
    },
    {
      q: "Are my images ever uploaded to a server?",
      a: "Never. All compression and format conversion run 100% locally on your Mac’s CPU and MediaEngine.",
    },
    {
      q: "Can it automatically compress macOS screenshots?",
      a: "Yes. Enable Watch Folder on your Desktop or Screenshots directory and every new screenshot is optimized automatically.",
    },
    {
      q: "Does it support AVIF and WebP as well as PNG and JPEG?",
      a: "Yes. ImageShrink supports PNG, JPEG, WebP, AVIF, and Apple HEIC/HEIF.",
    },
  ],
  priceDesc:
    `Own a permanent, unlimited batch image optimizer and converter for macOS. Pay ${IMAGESHRINK_PRICE} once.`,
  priceFeats: [
    "Unlimited batch PNG, JPEG, WebP, AVIF & HEIC compression",
    "Interactive Before / After optical comparison loupe",
    "Automatic macOS Screenshot folder watcher",
    "One-click GPS & camera EXIF privacy scrubber",
    "Display P3 & sRGB color profile preservation",
    "Batch responsive width/height downscaling",
    `One-time ${IMAGESHRINK_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "Lighter assets. Faster sites.",
  finalTitleSerif: `Own ImageShrink for ${IMAGESHRINK_PRICE}.`,
  footerEyebrow: "Optical image compression studio",
  footerStatementMain: "Every screenshot, photo, and web asset",
  footerStatementDim: "— PNG, JPEG, WebP, AVIF —",
  footerStatementTail: "shrunk locally on your Mac.",
  siblingLinks: craftSiblingLinks(['images2pdf', 'qrforge', 'spaceex', 'notchly']),
};

export default function ImageShrinkSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
