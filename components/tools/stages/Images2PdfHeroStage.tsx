"use client";

import { useState } from "react";
import { FileText, ArrowUpDown, ShieldCheck, Download, MoveUp, MoveDown, Layers } from "lucide-react";

interface MockPage {
  id: number;
  name: string;
  size: string;
  orientation: "portrait" | "landscape";
}

export function Images2PdfHeroStage() {
  const [pages, setPages] = useState<MockPage[]>([
    { id: 1, name: "invoice_scan_01.png", size: "2.4 MB", orientation: "portrait" },
    { id: 2, name: "tax_form_page_2.jpg", size: "1.8 MB", orientation: "portrait" },
    { id: 3, name: "architecture_diagram.png", size: "3.1 MB", orientation: "landscape" },
  ]);

  const movePage = (index: number, direction: "up" | "down") => {
    const newPages = [...pages];
    const target = direction === "up" ? index - 1 : index + 1;
    if (target < 0 || target >= newPages.length) return;
    const temp = newPages[index];
    newPages[index] = newPages[target];
    newPages[target] = temp;
    setPages(newPages);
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
        {/* Titlebar */}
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
              Images2PDF — Native PDFKit Document Builder
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "#2997FF" }}>
            <FileText size={14} />
            <span>Air-Gapped Multi-Page Assembly</span>
          </div>
        </div>

        {/* Workbench */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
          {/* Reorderable Deck */}
          <div>
            <div style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "10px" }}>
              PAGES REORDER DECK ({pages.length} PAGES):
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {pages.map((p, idx) => (
                <div
                  key={p.id}
                  style={{
                    background: "rgba(255, 255, 255, 0.03)",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                    borderRadius: "8px",
                    padding: "10px 14px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "4px", background: "rgba(255, 255, 255, 0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.75rem", fontWeight: 700, fontFamily: "var(--font-mono)", color: "var(--accent-cyan)" }}>
                      {idx + 1}
                    </span>
                    <div>
                      <div style={{ fontSize: "0.82rem", fontWeight: 600, color: "#ffffff" }}>{p.name}</div>
                      <div style={{ fontSize: "0.68rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                        {p.size} • {p.orientation.toUpperCase()}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: "4px" }}>
                    <button
                      onClick={() => movePage(idx, "up")}
                      disabled={idx === 0}
                      style={{
                        background: "rgba(255, 255, 255, 0.06)",
                        border: "none",
                        color: idx === 0 ? "rgba(255, 255, 255, 0.2)" : "#ffffff",
                        padding: "6px",
                        borderRadius: "4px",
                        cursor: idx === 0 ? "not-allowed" : "pointer",
                      }}
                    >
                      <MoveUp size={12} />
                    </button>
                    <button
                      onClick={() => movePage(idx, "down")}
                      disabled={idx === pages.length - 1}
                      style={{
                        background: "rgba(255, 255, 255, 0.06)",
                        border: "none",
                        color: idx === pages.length - 1 ? "rgba(255, 255, 255, 0.2)" : "#ffffff",
                        padding: "6px",
                        borderRadius: "4px",
                        cursor: idx === pages.length - 1 ? "not-allowed" : "pointer",
                      }}
                    >
                      <MoveDown size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compiled PDF Summary */}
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
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "8px" }}>
                OUTPUT PDF PROFILE
              </div>
              <div style={{ fontSize: "1.2rem", fontWeight: 700, color: "#ffffff", marginBottom: "4px" }}>
                Combined_Document.pdf
              </div>
              <div style={{ fontSize: "0.8rem", color: "var(--accent-emerald)", fontFamily: "var(--font-mono)" }}>
                Total Size: ~7.3 MB • 3 Pages
              </div>

              <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.7)" }}>
                <div>✓ Retains native DPI and crisp color profiles</div>
                <div>✓ Zero watermark or third-party branding</div>
                <div>✓ Processed 100% offline via macOS PDFKit</div>
              </div>
            </div>

            <div
              style={{
                marginTop: "20px",
                background: "rgba(192, 132, 252, 0.12)",
                border: "1px solid rgba(192, 132, 252, 0.3)",
                borderRadius: "8px",
                padding: "12px",
                textAlign: "center",
                color: "#2997FF",
                fontSize: "0.8rem",
                fontWeight: 600,
              }}
            >
              Exported via Apple PDFKit in 82ms
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
