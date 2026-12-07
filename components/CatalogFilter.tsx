"use client";

import { useState, useMemo } from "react";
import { Product } from "@/lib/products";
import { ProductCard } from "./ProductCard";
import { Search, X, SlidersHorizontal } from "lucide-react";

interface CatalogFilterProps {
  products: Product[];
  categories: string[];
}

export function CatalogFilter({ products, categories }: CatalogFilterProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        q === "" ||
        product.name.toLowerCase().includes(q) ||
        product.tagline.toLowerCase().includes(q) ||
        product.description.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        product.techStack.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Search & Category Filter Toolbar */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "20px",
          marginBottom: "36px",
        }}
      >
        {/* Search Bar */}
        <div
          style={{
            position: "relative",
            width: "100%",
            maxWidth: "640px",
            margin: "0 auto",
          }}
        >
          <Search
            size={16}
            style={{
              position: "absolute",
              left: "16px",
              top: "50%",
              transform: "translateY(-50%)",
              color: "var(--text-muted)",
              pointerEvents: "none",
            }}
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search 13 tools (e.g., json, port, diff, notch, subnet)..."
            aria-label="Search tools"
            style={{
              width: "100%",
              padding: "13px 44px 13px 44px",
              background: "#0a0a0a",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              color: "#ffffff",
              fontSize: "0.9rem",
              fontFamily: "var(--font-sans)",
              outline: "none",
              transition: "border-color 0.2s ease, box-shadow 0.2s ease",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "#333333";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--border)";
            }}
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              style={{
                position: "absolute",
                right: "12px",
                top: "50%",
                transform: "translateY(-50%)",
                background: "transparent",
                border: "none",
                color: "var(--text-muted)",
                cursor: "pointer",
                padding: "6px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category Pills & Count */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            const count =
              cat === "All"
                ? products.length
                : products.filter((p) => p.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "6px 14px",
                  borderRadius: "6px",
                  border: isSelected
                    ? "1px solid #ffffff"
                    : "1px solid var(--border)",
                  background: isSelected ? "#ffffff" : "transparent",
                  color: isSelected ? "#000000" : "var(--text-muted)",
                  fontSize: "0.8rem",
                  fontWeight: isSelected ? 600 : 400,
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  fontFamily: "var(--font-mono)",
                  transition: "all 0.15s ease",
                }}
              >
                <span>{cat}</span>
                <span
                  style={{
                    fontSize: "0.7rem",
                    opacity: isSelected ? 0.75 : 0.5,
                  }}
                >
                  [{count}]
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          paddingBottom: "16px",
          borderBottom: "1px solid var(--border)",
          marginBottom: "32px",
          fontSize: "0.75rem",
          fontFamily: "var(--font-mono)",
          color: "var(--text-muted)",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <SlidersHorizontal size={12} />
          SHOWING {filteredProducts.length} OF {products.length} APPS
        </span>
        <span>ONE-TIME PURCHASE • NO SUBSCRIPTIONS • LIFETIME</span>
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length === 0 ? (
        <div
          className="x-card"
          style={{
            padding: "60px 24px",
            textAlign: "center",
            maxWidth: "460px",
            margin: "0 auto",
          }}
        >
          <Search
            size={32}
            color="var(--text-muted)"
            style={{ marginBottom: "16px" }}
          />
          <h4
            style={{
              fontSize: "1.1rem",
              fontWeight: 600,
              marginBottom: "8px",
              color: "#ffffff",
            }}
          >
            No apps match &quot;{searchQuery}&quot;
          </h4>
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--text-muted)",
              marginBottom: "20px",
            }}
          >
            Try searching for &quot;json&quot;, &quot;port&quot;, &quot;diff&quot;, &quot;hash&quot;, or &quot;calc&quot;.
          </p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("All");
            }}
            className="x-btn-secondary"
            style={{ padding: "8px 18px" }}
          >
            Reset Catalog Filters
          </button>
        </div>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "16px",
          }}
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
