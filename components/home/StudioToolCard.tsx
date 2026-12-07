"use client";

import React from "react";
import Link from "next/link";
import { StudioTool } from "./studio-data";

interface StudioToolCardProps {
  tool: StudioTool;
}

export function StudioToolCard({ tool }: StudioToolCardProps) {
  const iconSrc =
    tool.slug === "notchly"
      ? "/notchly-icon-512.png"
      : `/images/app-icons/${tool.slug}.webp`;

  return (
    <article className="tx-card">
      {/* Real app screenshot */}
      <Link
        href={`/${tool.slug}`}
        className="tx-card-media-link"
        aria-label={`Open ${tool.name}`}
      >
        <div className="tx-card-media">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`/images/tools/${tool.slug}.webp`}
            alt={`${tool.name} macOS app screenshot`}
            width={1600}
            height={1000}
            loading="lazy"
            decoding="async"
          />
        </div>
      </Link>

      {/* Clean Minimal Meta */}
      <div>
        <div className="tx-card-top" style={{ marginBottom: "8px" }}>
          <div className="tx-card-id">
            <div
              className="tx-card-icon"
              style={{
                width: "36px",
                height: "36px",
                borderRadius: "10px",
                padding: 0,
                overflow: "hidden",
                background: "transparent",
                border: "none",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={iconSrc}
                alt=""
                width={36}
                height={36}
                style={{ width: "100%", height: "100%", display: "block" }}
              />
            </div>
            <div>
              <h3 className="tx-card-title" style={{ fontSize: "18.5px" }}>
                {tool.name}
              </h3>
            </div>
          </div>

          <span className="tx-card-price">{tool.price}</span>
        </div>

        <p
          className="tx-card-tagline"
          style={{
            margin: "0 0 14px",
            fontSize: "13.5px",
            lineHeight: 1.45,
          }}
        >
          {tool.shortHook}
        </p>

        <div className="tx-card-specs" style={{ marginBottom: "16px" }}>
          {tool.specs.map((spec) => (
            <span key={spec} className="tx-card-spec-chip">
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Crisp Action Footer */}
      <div className="tx-card-actions" style={{ paddingTop: "14px", justifyContent: "flex-end" }}>
        <Link href={`/${tool.slug}`} className="tx-card-link">
          <span>Explore</span>
          <span>→</span>
        </Link>
      </div>
    </article>
  );
}
export default StudioToolCard;
