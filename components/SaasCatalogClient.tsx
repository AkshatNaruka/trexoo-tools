"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import {
  SAAS_PRODUCTS,
  SAAS_CATEGORIES,
  SaasProduct,
} from "@/lib/saas-products";
import {
  ExternalLink,
  Search,
  Sparkles,
  CheckCircle2,
  Globe,
  Layers,
  ArrowRight,
  ChevronRight,
  TrendingUp,
  Cpu,
} from "lucide-react";

export function SaasCatalogClient() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All Products");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeFeatured, setActiveFeatured] = useState<number>(0);

  const featuredProducts = useMemo(
    () => SAAS_PRODUCTS.filter((p) => p.featured),
    []
  );

  const filteredProducts = useMemo(() => {
    return SAAS_PRODUCTS.filter((product) => {
      const matchesCategory =
        selectedCategory === "All Products" ||
        product.category === selectedCategory;

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.tags.some((tag) => tag.toLowerCase().includes(q));

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const currentFeatured = featuredProducts[activeFeatured] || featuredProducts[0];

  return (
    <div style={{ width: "100%", maxWidth: "1280px", margin: "0 auto" }}>
      {/* 1. FEATURED SPOTLIGHT STAGE */}
      {featuredProducts.length > 0 && !searchQuery && selectedCategory === "All Products" && (
        <div
          style={{
            marginBottom: "72px",
            background: "linear-gradient(145deg, #0c0f17 0%, #05070a 100%)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "var(--radius-xl, 24px)",
            padding: "36px",
            position: "relative",
            overflow: "hidden",
            boxShadow: "0 24px 64px -12px rgba(0, 0, 0, 0.7)",
          }}
        >
          {/* Subtle Accent Glow */}
          <div
            style={{
              position: "absolute",
              top: "-80px",
              right: "-80px",
              width: "360px",
              height: "360px",
              borderRadius: "50%",
              background: `radial-gradient(circle, ${currentFeatured.accentColor || "#3b82f6"}33 0%, transparent 70%)`,
              pointerEvents: "none",
              filter: "blur(60px)",
              transition: "background 0.5s ease",
            }}
          />

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "28px",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  padding: "4px 12px",
                  borderRadius: "999px",
                  background: "rgba(255, 255, 255, 0.08)",
                  border: "1px solid rgba(255, 255, 255, 0.15)",
                  color: "#ffffff",
                }}
              >
                <Sparkles size={12} color="#f59e0b" />
                Featured Flagship Platform
              </span>
              <span
                style={{
                  fontSize: "0.8rem",
                  color: "rgba(255, 255, 255, 0.4)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                0{activeFeatured + 1} / 0{featuredProducts.length}
              </span>
            </div>

            {/* Featured Tab Switches */}
            <div style={{ display: "flex", gap: "8px" }}>
              {featuredProducts.map((p, idx) => (
                <button
                  key={p.slug}
                  onClick={() => setActiveFeatured(idx)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: "999px",
                    fontSize: "0.8rem",
                    fontWeight: 600,
                    border:
                      activeFeatured === idx
                        ? `1px solid ${p.accentColor || "#ffffff"}`
                        : "1px solid rgba(255, 255, 255, 0.1)",
                    background:
                      activeFeatured === idx
                        ? "rgba(255, 255, 255, 0.12)"
                        : "transparent",
                    color:
                      activeFeatured === idx
                        ? "#ffffff"
                        : "rgba(255, 255, 255, 0.5)",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  {p.name}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "36px",
              alignItems: "center",
            }}
          >
            {/* Left Content */}
            <div>
              <div
                style={{
                  display: "inline-block",
                  fontSize: "0.8rem",
                  fontWeight: 600,
                  color: currentFeatured.accentColor || "#3b82f6",
                  marginBottom: "8px",
                  letterSpacing: "0.04em",
                }}
              >
                {currentFeatured.category}
              </div>

              <h2
                style={{
                  fontSize: "2.2rem",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "#ffffff",
                  lineHeight: 1.15,
                  marginBottom: "12px",
                }}
              >
                {currentFeatured.name}
              </h2>

              <p
                style={{
                  fontSize: "1.1rem",
                  fontWeight: 500,
                  color: "rgba(255, 255, 255, 0.85)",
                  marginBottom: "16px",
                  lineHeight: 1.4,
                }}
              >
                {currentFeatured.tagline}
              </p>

              <p
                style={{
                  fontSize: "0.95rem",
                  lineHeight: 1.6,
                  color: "rgba(255, 255, 255, 0.65)",
                  marginBottom: "24px",
                }}
              >
                {currentFeatured.description}
              </p>

              {/* Key Features */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr",
                  gap: "10px",
                  marginBottom: "28px",
                }}
              >
                {currentFeatured.keyFeatures.map((feat, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px",
                      fontSize: "0.88rem",
                      color: "rgba(255, 255, 255, 0.8)",
                    }}
                  >
                    <CheckCircle2
                      size={16}
                      color={currentFeatured.accentColor || "#3b82f6"}
                      style={{ marginTop: "2px", flexShrink: 0 }}
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Tech stack pills */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginBottom: "32px",
                }}
              >
                {currentFeatured.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "0.75rem",
                      padding: "4px 10px",
                      borderRadius: "6px",
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      color: "rgba(255, 255, 255, 0.7)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
                <a
                  href={currentFeatured.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    background: "#ffffff",
                    color: "#000000",
                    fontWeight: 600,
                    fontSize: "0.95rem",
                    padding: "12px 24px",
                    borderRadius: "999px",
                    textDecoration: "none",
                    boxShadow: "0 4px 20px rgba(255, 255, 255, 0.2)",
                    transition: "transform 0.15s ease, box-shadow 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "scale(1.03)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "scale(1)";
                  }}
                >
                  <span>Launch {currentFeatured.name}</span>
                  <ExternalLink size={16} />
                </a>

                <span
                  style={{
                    fontSize: "0.85rem",
                    color: "rgba(255, 255, 255, 0.5)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {currentFeatured.pricing}
                </span>
              </div>
            </div>

            {/* Right Visual / Preview Display */}
            <div
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                background: "rgba(0, 0, 0, 0.5)",
                aspectRatio: "16 / 10",
                display: "flex",
                flexDirection: "column",
                boxShadow: "0 20px 50px rgba(0, 0, 0, 0.5)",
              }}
            >
              {/* Window Header */}
              <div
                style={{
                  height: "36px",
                  background: "rgba(20, 20, 25, 0.8)",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
                  display: "flex",
                  alignItems: "center",
                  padding: "0 14px",
                  gap: "8px",
                  fontSize: "0.75rem",
                  color: "rgba(255, 255, 255, 0.5)",
                  fontFamily: "var(--font-mono)",
                }}
              >
                <div style={{ display: "flex", gap: "6px" }}>
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ff5f56" }} />
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#ffbd2e" }} />
                  <div style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#27c93f" }} />
                </div>
                <div
                  style={{
                    flex: 1,
                    textAlign: "center",
                    padding: "2px 8px",
                    background: "rgba(255, 255, 255, 0.04)",
                    borderRadius: "4px",
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {currentFeatured.url.replace("https://", "")}
                </div>
              </div>

              {/* Image or High-Tech Visual Container */}
              <div
                style={{
                  flex: 1,
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#080b10",
                  overflow: "hidden",
                }}
              >
                {currentFeatured.image ? (
                  <Image
                    src={currentFeatured.image}
                    alt={`${currentFeatured.name} preview`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                ) : (
                  <div
                    style={{
                      textAlign: "center",
                      padding: "40px 24px",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                      height: "100%",
                      background: `radial-gradient(circle at center, ${currentFeatured.accentColor || "#3b82f6"}18 0%, #080b10 80%)`,
                    }}
                  >
                    <Globe
                      size={54}
                      color={currentFeatured.accentColor || "#3b82f6"}
                      style={{ marginBottom: "16px", opacity: 0.85 }}
                    />
                    <div
                      style={{
                        fontSize: "1.4rem",
                        fontWeight: 700,
                        color: "#ffffff",
                        marginBottom: "6px",
                      }}
                    >
                      {currentFeatured.name}
                    </div>
                    <div
                      style={{
                        fontSize: "0.85rem",
                        color: "rgba(255, 255, 255, 0.6)",
                        maxWidth: "320px",
                        lineHeight: 1.4,
                      }}
                    >
                      {currentFeatured.tagline}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. SEARCH & FILTER TOOLBAR */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          {/* Section Heading */}
          <div>
            <h3
              style={{
                fontSize: "1.5rem",
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "-0.02em",
                marginBottom: "4px",
              }}
            >
              All Cloud SaaS &amp; Web Applications
            </h3>
            <p style={{ fontSize: "0.88rem", color: "rgba(255, 255, 255, 0.5)" }}>
              Showing {filteredProducts.length} production platforms built for speed, utility, and design
            </p>
          </div>

          {/* Search Box */}
          <div
            style={{
              position: "relative",
              width: "100%",
              maxWidth: "340px",
            }}
          >
            <Search
              size={16}
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "rgba(255, 255, 255, 0.4)",
              }}
            />
            <input
              type="text"
              placeholder="Search by name, tag, or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 14px 10px 40px",
                borderRadius: "999px",
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                color: "#ffffff",
                fontSize: "0.85rem",
                outline: "none",
                transition: "border-color 0.2s ease",
              }}
              onFocus={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.3)")}
              onBlur={(e) => (e.target.style.borderColor = "rgba(255, 255, 255, 0.1)")}
            />
          </div>
        </div>

        {/* Category Filter Pills */}
        <div
          style={{
            display: "flex",
            gap: "8px",
            overflowX: "auto",
            paddingBottom: "8px",
            scrollbarWidth: "none",
          }}
        >
          {SAAS_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "999px",
                  fontSize: "0.82rem",
                  fontWeight: isSelected ? 600 : 400,
                  whiteSpace: "nowrap",
                  background: isSelected ? "#ffffff" : "rgba(255, 255, 255, 0.04)",
                  color: isSelected ? "#000000" : "rgba(255, 255, 255, 0.65)",
                  border: isSelected
                    ? "1px solid #ffffff"
                    : "1px solid rgba(255, 255, 255, 0.08)",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. PRODUCT GRID */}
      {filteredProducts.length === 0 ? (
        <div
          style={{
            textAlign: "center",
            padding: "80px 20px",
            background: "rgba(255, 255, 255, 0.02)",
            borderRadius: "16px",
            border: "1px dashed rgba(255, 255, 255, 0.1)",
          }}
        >
          <Search size={32} color="rgba(255, 255, 255, 0.3)" style={{ marginBottom: "12px" }} />
          <p style={{ color: "#ffffff", fontSize: "1.1rem", fontWeight: 600 }}>
            No matching products found
          </p>
          <p style={{ color: "rgba(255, 255, 255, 0.5)", fontSize: "0.85rem", marginTop: "4px" }}>
            Try adjusting your search query or switching to All Products.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
            gap: "24px",
          }}
        >
          {filteredProducts.map((product) => (
            <div
              key={product.slug}
              style={{
                background: "linear-gradient(180deg, #0f1218 0%, #090a0f 100%)",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "16px",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                transition: "transform 0.2s ease, border-color 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.22)";
                e.currentTarget.style.boxShadow = "0 16px 36px rgba(0, 0, 0, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.08)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              {/* Card Header: Category & Badge */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: "16px",
                }}
              >
                <span
                  style={{
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color: product.accentColor || "var(--accent-cyan)",
                  }}
                >
                  {product.category}
                </span>

                {product.badge && (
                  <span
                    style={{
                      fontSize: "0.7rem",
                      fontWeight: 600,
                      padding: "2px 8px",
                      borderRadius: "999px",
                      background: "rgba(255, 255, 255, 0.06)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      color: "rgba(255, 255, 255, 0.8)",
                    }}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Title & Tagline */}
              <div style={{ marginBottom: "14px" }}>
                <h4
                  style={{
                    fontSize: "1.35rem",
                    fontWeight: 700,
                    color: "#ffffff",
                    letterSpacing: "-0.02em",
                    marginBottom: "6px",
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <span>{product.name}</span>
                </h4>
                <p
                  style={{
                    fontSize: "0.88rem",
                    color: "rgba(255, 255, 255, 0.8)",
                    lineHeight: 1.35,
                    fontWeight: 500,
                  }}
                >
                  {product.tagline}
                </p>
              </div>

              {/* Optional Preview Image Thumbnail */}
              {product.image && (
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "150px",
                    borderRadius: "10px",
                    overflow: "hidden",
                    marginBottom: "16px",
                    border: "1px solid rgba(255, 255, 255, 0.08)",
                  }}
                >
                  <Image
                    src={product.image}
                    alt={`${product.name} screenshot`}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                </div>
              )}

              {/* Description */}
              <p
                style={{
                  fontSize: "0.85rem",
                  lineHeight: 1.55,
                  color: "rgba(255, 255, 255, 0.6)",
                  marginBottom: "18px",
                }}
              >
                {product.description}
              </p>

              {/* Feature Points */}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                  marginBottom: "20px",
                  flex: 1,
                }}
              >
                {product.keyFeatures.slice(0, 3).map((feat, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                      fontSize: "0.8rem",
                      color: "rgba(255, 255, 255, 0.7)",
                    }}
                  >
                    <CheckCircle2
                      size={14}
                      color={product.accentColor || "#38bdf8"}
                      style={{ marginTop: "2px", flexShrink: 0 }}
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              {/* Tags */}
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "6px",
                  marginBottom: "22px",
                }}
              >
                {product.tags.map((tag) => (
                  <span
                    key={tag}
                    style={{
                      fontSize: "0.7rem",
                      padding: "2px 8px",
                      borderRadius: "4px",
                      background: "rgba(255, 255, 255, 0.04)",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                      color: "rgba(255, 255, 255, 0.5)",
                      fontFamily: "var(--font-mono)",
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Bottom Row: Pricing & External CTA */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: "16px",
                  borderTop: "1px solid rgba(255, 255, 255, 0.06)",
                  marginTop: "auto",
                }}
              >
                <span
                  style={{
                    fontSize: "0.78rem",
                    color: "rgba(255, 255, 255, 0.5)",
                    fontFamily: "var(--font-mono)",
                  }}
                >
                  {product.pricing}
                </span>

                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    fontSize: "0.82rem",
                    fontWeight: 600,
                    color: "#ffffff",
                    background: "rgba(255, 255, 255, 0.08)",
                    border: "1px solid rgba(255, 255, 255, 0.15)",
                    padding: "8px 14px",
                    borderRadius: "999px",
                    textDecoration: "none",
                    transition: "all 0.15s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "#ffffff";
                    e.currentTarget.style.color = "#000000";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.08)";
                    e.currentTarget.style.color = "#ffffff";
                  }}
                >
                  <span>Open App</span>
                  <ExternalLink size={13} />
                </a>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
