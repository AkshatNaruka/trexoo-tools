"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const IMAGES2PDF_PRICE = craftProductPrice("images2pdf");

interface SheetPage {
  id: string;
  title: string;
  dims: string;
  accent: string;
}

const INITIAL_PAGES: SheetPage[] = [
  { id: "p1", title: "01_Cover_Render.heic", dims: "4032×3024", accent: "#fb7185" },
  { id: "p2", title: "02_Floorplan_RevB.png", dims: "3508×2480", accent: "#38bdf8" },
  { id: "p3", title: "03_Invoice_Scan.jpg", dims: "2550×3300", accent: "#fbbf24" },
  { id: "p4", title: "04_Signed_NDA.heic", dims: "3024×4032", accent: "#34d399" },
];

function Images2PdfStage() {
  const [pages, setPages] = useState<SheetPage[]>(INITIAL_PAGES);
  const [paper, setPaper] = useState<"A4" | "Letter" | "Native">("A4");
  const [margin, setMargin] = useState<"0pt" | "24pt" | "48pt">("24pt");
  const [activeIdx, setActiveIdx] = useState<number>(0);

  const moveLeft = (idx: number) => {
    if (idx === 0) return;
    const copy = [...pages];
    const tmp = copy[idx - 1];
    copy[idx - 1] = copy[idx];
    copy[idx] = tmp;
    setPages(copy);
    setActiveIdx(idx - 1);
  };

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      {/* Top Binder Toolbar */}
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
        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.48)", marginRight: 4 }}>
            PAPER:
          </span>
          {(["A4", "Letter", "Native"] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPaper(p)}
              style={{
                background: paper === p ? "#e11d48" : "rgba(255,255,255,0.06)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "4px 12px",
                fontSize: 11.5,
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {p}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          <span style={{ fontSize: 11, color: "rgba(255,255,255,0.48)", marginRight: 4 }}>
            MARGIN:
          </span>
          {(["0pt", "24pt", "48pt"] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMargin(m)}
              style={{
                background: margin === m ? "rgba(225, 29, 72, 0.25)" : "rgba(255,255,255,0.05)",
                color: margin === m ? "#fda4af" : "rgba(255,255,255,0.65)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "4px 10px",
                fontSize: 11.5,
                fontWeight: 650,
                fontFamily: "var(--mono)",
                cursor: "pointer",
              }}
            >
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Contact-Sheet Lighttable Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 10,
          marginBottom: 14,
        }}
      >
        {pages.map((pg, idx) => {
          const pad = margin === "0pt" ? 0 : margin === "24pt" ? 8 : 15;
          return (
            <div
              key={pg.id}
              onClick={() => setActiveIdx(idx)}
              style={{
                padding: 10,
                borderRadius: 12,
                background:
                  activeIdx === idx ? "rgba(225, 29, 72, 0.14)" : "rgba(255,255,255,0.035)",
                border:
                  activeIdx === idx
                    ? "1px solid rgba(251, 113, 133, 0.55)"
                    : "1px solid rgba(255,255,255,0.08)",
                cursor: "pointer",
                transition: "all 0.18s ease",
              }}
            >
              {/* Simulated Paper Sheet */}
              <div
                style={{
                  height: 98,
                  borderRadius: 6,
                  background: "#ffffff",
                  padding: pad,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  marginBottom: 8,
                  transition: "padding 0.2s ease",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 3,
                    background: `linear-gradient(135deg, ${pg.accent}, #1e293b)`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontFamily: "var(--mono)",
                    fontSize: 11,
                    fontWeight: 800,
                  }}
                >
                  PAGE 0{idx + 1}
                </div>
              </div>

              <div
                style={{
                  fontSize: 11,
                  fontWeight: 650,
                  color: "#fff",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {pg.title}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: 4,
                  fontSize: 10,
                  color: "rgba(255,255,255,0.46)",
                  fontFamily: "var(--mono)",
                }}
              >
                <span>{pg.dims}</span>
                {idx > 0 && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      moveLeft(idx);
                    }}
                    style={{
                      background: "rgba(255,255,255,0.1)",
                      color: "#fff",
                      border: "none",
                      borderRadius: 4,
                      padding: "1px 6px",
                      fontSize: 10,
                      cursor: "pointer",
                    }}
                  >
                    &larr; Move
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Output Summary Bar */}
      <div
        style={{
          padding: "10px 14px",
          borderRadius: 10,
          background: "rgba(0,0,0,0.34)",
          border: "1px solid rgba(255,255,255,0.07)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: "var(--mono)",
          fontSize: 12,
        }}
      >
        <span style={{ color: "rgba(255,255,255,0.75)" }}>
          Output: <b style={{ color: "#fff" }}>Bound_Portfolio_2025.pdf</b> (4 Pages &middot;{" "}
          {paper} &middot; {margin} Margin)
        </span>
        <span style={{ color: "#fda4af", fontWeight: 700 }}>300 DPI Print Ready &middot; 1.8 MB</span>
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "images2pdf",
  name: "Images2PDF",
  glyph: "📄",
  price: IMAGES2PDF_PRICE,
  downloadUrl: downloadUrlFor("images2pdf"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f7f5f2",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#ede9e3",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(225, 29, 72, 0.32)",
    "--stage-glow-2": "rgba(245, 158, 11, 0.22)",
    "--stage-bg-1": "#1b0f13",
    "--stage-bg-2": "#0b0608",
  } as React.CSSProperties,
  eyebrow: "Native Contact-Sheet Lighttable & PDF Binder",
  heroTitleMain: "Bind scattered photos",
  heroTitleSerif: "into one crisp PDF.",
  heroSub:
    "Drop iPhone HEIC scans, receipts, design boards, or passport photos onto a tactile macOS lighttable. Reorder visually, set clean A4 or Letter margins, and export a single PDF offline.",
  heroNote: `macOS 14+ · Native Quartz PDFKit Engine · One-time ${IMAGES2PDF_PRICE} purchase, no subscription`,
  menubarLeft: ["Lighttable", "Paper Size", "Margins", "Security"],
  menubarStatus: "Quartz PDFKit · 100% Offline",
  windowTitle: "Images2PDF — Contact-Sheet Lighttable Studio",
  windowBadge: "A4 · US Letter · Zero Bleed",
  heroStage: <Images2PdfStage />,
  statementMain: "Never upload passport scans, tax receipts, or signed NDAs to a ‘Free JPG to PDF’ website.",
  statementSerif: "Bind them privately on your Mac.",
  statementDim: "In three seconds.",
  ticker: [
    `One-time purchase (${IMAGES2PDF_PRICE})`,
    "Visual contact-sheet lighttable",
    "HEIC · PNG · JPEG · WebP · TIFF",
    "A4 · US Letter · Fit-to-Image",
    "Custom margin bleed & framing",
    "AES-256 password encryption",
    "100% offline local privacy",
  ],
  sceneEyebrow: "Built for receipts, portfolios & legal",
  sceneTitleMain: "Arrange on the lighttable.",
  sceneTitleSerif: "Bind in one click.",
  sceneSub:
    "macOS Preview’s sidebar often exports mixed-resolution images with giant mismatched pages. Images2PDF normalizes every image onto a uniform paper grid automatically.",
  scenes: [
    {
      tag: "Uniform Pages",
      eyebrow: "A4 · US Letter · Legal",
      title: "Normalize mixed iPhone photos and desktop screenshots onto uniform sheets.",
      detail:
        "No more jarring PDFs where page 1 is tiny and page 2 is 4000px wide. Every image is centered cleanly on standard paper geometry.",
      badge: "Normalized Geometry",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(225, 29, 72, 0.14)",
            border: "1px solid rgba(225, 29, 72, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#fecdd3",
          }}
        >
          12 mixed HEIC + PNG files &rarr; 12 uniform ISO A4 Portrait pages
        </div>
      ),
    },
    {
      tag: "Lighttable",
      eyebrow: "Tactile Drag & Reorder",
      title: "Drag thumbnails, rotate 90°, or auto-sort by filename and EXIF date.",
      detail:
        "See all 50 pages at once on an illuminated contact-sheet grid so you can spot upside-down scans or out-of-order pages immediately.",
      badge: "Visual Contact Sheet",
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
          Sorted by EXIF Capture Date &middot; Page 03 rotated 90° CW
        </div>
      ),
    },
    {
      tag: "File Size Target",
      eyebrow: "Email & Portal Ready",
      title: "Keep multi-page PDFs under strict 5 MB or 10 MB upload limits.",
      detail:
        "Government portals and expense systems reject 40 MB PDFs. Choose Screen (72 DPI), Office (150 DPI), or Print (300 DPI) output.",
      badge: "Portal-Friendly Size",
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
          18 Expense Receipts (42 MB raw) &rarr; Bound_Expenses.pdf (2.1 MB)
        </div>
      ),
    },
    {
      tag: "AES-256 Lock",
      eyebrow: "Password Protection",
      title: "Encrypt sensitive tax, medical, or legal PDFs before sending.",
      detail:
        "Add a standard PDF open-password with native macOS Quartz AES-256 encryption right during export.",
      badge: "AES-256 Encrypted",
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
          Encryption: Quartz AES-256 &middot; Password Required to Open
        </div>
      ),
    },
  ],
  ambientPill: "Auto Page Numbers",
  ambientTitle: "Stamp clean ‘Page 1 of 12’ footers along the bottom margin.",
  ambientSub: "Archival grade.",
  ambientPrivacy: "100% local Quartz PDFKit · Safe for IDs, taxes & contracts",
  aboutIntroMain: "Combining ten iPhone HEIC photos into a clean PDF on macOS:",
  aboutIntroSerif: "shouldn’t be a ten-minute fight with Preview.",
  aboutIntroTail:
    "Images2PDF is a dedicated macOS contact-sheet binder that turns any folder of images into a polished, properly sized document.",
  bentoDarkTitle: "Native Apple Quartz PDFKit:",
  bentoDarkMuted:
    "renders multi-hundred-page PDFs with hardware-accelerated HEIC decoding, ICC color management, and optional AES-256 encryption.",
  bentoToggleLabel: "24pt Clean Margin",
  bentoTogglePillOff: "Zero-Bleed Full Page",
  bentoTogglePillOn: "24pt Archival Margin",
  bentoGlassLabel: "Tactile contact-sheet binder",
  bentoStatBig: "300",
  bentoStatTitle: "DPI archival print quality",
  bentoStatDesc:
    "Or switch to 150 DPI Office mode to breeze past 10 MB email attachment limits.",
  bentoRows: [
    { label: "Paper Presets", dots: 5, val: "A4 / Letter / Fit" },
    { label: "Input Formats", dots: 5, val: "HEIC / PNG / JPG" },
    { label: "Encryption", dots: 4, val: "AES-256" },
  ],
  bentoTiles: [
    { icon: "📄", label: "A4 / Letter", hot: true },
    { icon: "🖼", label: "Zero Bleed" },
    { icon: "🔒", label: "AES-256 Lock" },
    { icon: "🔢", label: "Page Footers" },
  ],
  bentoNumBig: "0",
  bentoNumTitle: "Cloud uploads",
  bentoNumDesc:
    "Passports, bank statements, and signed contracts never leave your Mac.",
  specs: [
    { v: "6", u: "formats", l: "Accepts HEIC, HEIF, PNG, JPEG, WebP, and multi-page TIFF files." },
    { v: "3", u: "DPI tiers", l: "72 DPI Email, 150 DPI Office, and 300 DPI Archival Print presets." },
    { v: "256", u: "-bit AES", l: "Optional native PDF password encryption for confidential packets." },
    { v: "0", u: "servers", l: "100% offline execution inside a strict macOS sandbox." },
    { v: "14+", u: "macOS", l: "Universal native Swift app for Apple Silicon and Intel Macs." },
    { v: IMAGES2PDF_PRICE, u: "once", l: "One-time standalone purchase. No subscriptions, no bundles." },
  ],
  accordion: [
    {
      label: "Paper & Bleed",
      eyebrow: "Layout Precision",
      titleMain: "A4, US Letter,",
      titleSerif: "or edge-to-edge.",
      desc: "Use crisp white margins for receipt packets and contracts, or Zero-Bleed Fit-to-Image for design presentations.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#fda4af" }}>
          ISO A4 (210&times;297mm) &middot; 24pt Margin &middot; Auto-Center
        </div>
      ),
    },
    {
      label: "Ordering",
      eyebrow: "Contact Sheet",
      titleMain: "Drag to sequence.",
      titleSerif: "Or sort by EXIF.",
      desc: "Arrange pages visually on the lighttable or sort 100 photos chronologically by camera capture timestamp.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          42 images sorted by EXIF DateTimeOriginal &middot; Ready to bind
        </div>
      ),
    },
    {
      label: "Compression",
      eyebrow: "Smart Downsampling",
      titleMain: "Shrink 50 MB of scans",
      titleSerif: "into a 3 MB PDF.",
      desc: "Built-in Quartz JPEG/flate stream compression keeps your bound PDF crisp while easily fitting inside email limits.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#93c5fd" }}>
          150 DPI Office Preset &rarr; 91% smaller PDF file size
        </div>
      ),
    },
  ],
  stepsHeadMain: "Drop. Sequence.",
  stepsHeadSerif: "Export PDF.",
  steps: [
    {
      num: "01.",
      title: "Drop your images or folder onto the lighttable.",
      desc: "Mix iPhone HEIC AirDrops, PNG screenshots, and scanned JPEGs freely.",
    },
    {
      num: "02.",
      title: "Drag to reorder or rotate individual sheets.",
      desc: "See every page thumbnail clearly and fix orientation with one click.",
    },
    {
      num: "03.",
      title: "Choose Paper Size, Margin, and DPI.",
      desc: "Pick A4, US Letter, or Fit-to-Image and toggle optional page numbering.",
    },
    {
      num: "04.",
      title: "Export your bound PDF locally.",
      desc: "Save straight to disk with optional AES-256 password protection.",
    },
  ],
  faqs: [
    {
      q: "Is Images2PDF a one-time standalone purchase?",
      a: `Yes. Images2PDF is ${IMAGES2PDF_PRICE} once for a lifetime standalone license — no subscriptions and no bundle packs.`,
    },
    {
      q: "Why use Images2PDF instead of macOS Preview?",
      a: "Preview frequently exports mixed-resolution photos as a PDF with wildly different page widths, lacks margin controls, and makes reordering 30+ images in a tiny sidebar tedious. Images2PDF provides a full-window lighttable and uniform page normalization.",
    },
    {
      q: "Does it support iPhone HEIC photos directly?",
      a: "Yes. AirDrop HEIC photos straight from your iPhone and bind them into a universal PDF without converting them first.",
    },
    {
      q: "Are my documents processed offline?",
      a: "100% offline. Sensitive ID scans, medical receipts, and legal agreements never leave your Mac.",
    },
  ],
  priceDesc:
    `Own a permanent, private contact-sheet and PDF binder for macOS. Pay ${IMAGES2PDF_PRICE} once.`,
  priceFeats: [
    "Full-window contact-sheet lighttable with drag reordering",
    "Uniform A4, US Letter, Legal & Fit-to-Image page modes",
    "Customizable margin bleed (0pt, 24pt, 48pt) & page footers",
    "Direct iPhone HEIC, PNG, JPEG, WebP & TIFF support",
    "Built-in 72 / 150 / 300 DPI file-size optimization",
    "Optional Quartz AES-256 PDF password encryption",
    `One-time ${IMAGES2PDF_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "Bind documents privately.",
  finalTitleSerif: `Own Images2PDF for ${IMAGES2PDF_PRICE}.`,
  footerEyebrow: "Contact-sheet & PDF binder",
  footerStatementMain: "Every scan, receipt, and design board",
  footerStatementDim: "— normalized and bound —",
  footerStatementTail: "privately on your Mac.",
  siblingLinks: craftSiblingLinks(['imageshrink', 'qrforge', 'textdiff', 'notchly']),
};

export default function Images2PdfSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
