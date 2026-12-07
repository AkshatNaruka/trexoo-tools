"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PRODUCTS } from "@/lib/products";

export function Header() {
  const pathname = usePathname();
  const [isCompact, setIsCompact] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsCompact(window.scrollY > 60);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
    <nav
      className={`notch-nav ${isCompact ? "nav-compact" : ""}`}
      aria-label="Main Navigation"
    >
      <Link
        href="/"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          textDecoration: "none",
          color: "#ffffff",
        }}
      >
        <div
          style={{
            width: "22px",
            height: "22px",
            borderRadius: "5px",
            background: "#ffffff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#09090b",
            fontWeight: 800,
            fontSize: "12px",
            fontFamily: "var(--font-mono)",
          }}
        >
          <img src="/trexoo-mark-black.svg" alt="" width={14} height={14} />
        </div>
        <span style={{ fontWeight: 700, fontSize: "14px", letterSpacing: "-0.02em" }}>
          Trexoo
        </span>
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: "8px", marginLeft: "auto" }}>
        <Link
          href="/downloads"
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "6px 14px",
            borderRadius: "9999px",
            border: "1px solid rgba(255,255,255,0.22)",
            color: "#ffffff",
            fontSize: "12px",
            fontWeight: 600,
            textDecoration: "none",
          }}
        >
          Downloads
        </Link>
        <Link
          href="/products"
          className="notch-nav-cta"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "6px 14px",
            borderRadius: "9999px",
            background: "#ffffff",
            color: "#000000",
            fontSize: "12px",
            fontWeight: 600,
            textDecoration: "none",
            transition: "transform 0.15s ease",
          }}
        >
          <span>Catalog →</span>
        </Link>
      </div>
    </nav>
  );
}
