"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ALTERNATIVES } from "@/lib/alternatives";
import { PRODUCTS } from "@/lib/products";

export function Footer() {
  const pathname = usePathname();

  if (
    pathname === "/" ||
    pathname === "/products" ||
    pathname === "/ios" ||
    pathname.startsWith("/category/") ||
    PRODUCTS.some((p) => pathname === `/${p.slug}`)
  ) {
    return null;
  }

  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255, 255, 255, 0.08)",
        backgroundColor: "#000000",
        paddingTop: "64px",
        paddingBottom: "48px",
        marginTop: "100px",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
            gap: "36px",
            marginBottom: "56px",
          }}
        >
          <div style={{ gridColumn: "span 1" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div
                style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "5px",
                  background: "#ffffff",
                  color: "#000000",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  fontSize: "11px",
                  fontFamily: "var(--font-mono)",
                }}
              >
                ▲
              </div>
              <span style={{ fontWeight: 700, fontSize: "0.95rem", letterSpacing: "-0.03em", color: "#ffffff" }}>
                TREXOO
              </span>
            </div>
            <p
              style={{
                fontSize: "0.82rem",
                color: "var(--text-muted)",
                lineHeight: 1.6,
                marginBottom: "16px",
              }}
            >
              13 native macOS utilities. Pay once, own forever.
            </p>
          </div>

          <div>
            <h4
              style={{
                fontSize: "0.72rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                marginBottom: "14px",
              }}
            >
              Native Tools (1–7)
            </h4>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "9px",
                fontSize: "0.82rem",
              }}
            >
              {PRODUCTS.slice(0, 7).map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} style={{ color: "var(--text-secondary)" }}>
                    {p.name} <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>${p.priceUSD.toFixed(2)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontSize: "0.72rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                marginBottom: "14px",
              }}
            >
              Native Tools (8–13)
            </h4>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "9px",
                fontSize: "0.82rem",
              }}
            >
              {PRODUCTS.slice(7).map((p) => (
                <li key={p.slug}>
                  <Link href={`/${p.slug}`} style={{ color: "var(--text-secondary)" }}>
                    {p.name} <span style={{ color: "var(--text-muted)", fontFamily: "var(--font-mono)", fontSize: "0.72rem" }}>${p.priceUSD.toFixed(2)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4
              style={{
                fontSize: "0.72rem",
                fontWeight: 600,
                textTransform: "uppercase",
                letterSpacing: "0.06em",
                fontFamily: "var(--font-mono)",
                color: "var(--text-muted)",
                marginBottom: "14px",
              }}
            >
              Alternatives
            </h4>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: "9px",
                fontSize: "0.82rem",
              }}
            >
              <li>
                <Link href="/downloads" style={{ color: "var(--text-secondary)" }}>
                  Free downloads (.dmg / .zip / curl)
                </Link>
              </li>
              {ALTERNATIVES.slice(0, 5).map((alt) => (
                <li key={alt.slug}>
                  <Link href={`/alternatives/${alt.slug}`} style={{ color: "var(--text-secondary)" }}>
                    vs {alt.competitorName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
