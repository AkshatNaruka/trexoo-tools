"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const MARGINCALC_PRICE = craftProductPrice("margincalc");

function MarginCalcStage() {
  const [cost, setCost] = useState<number>(28);
  const [targetMargin, setTargetMargin] = useState<number>(65);
  const [feeMode, setFeeMode] = useState<"stripe" | "appstore" | "none">("stripe");

  const price = cost / (1 - targetMargin / 100);
  const gatewayFee =
    feeMode === "stripe"
      ? price * 0.029 + 0.3
      : feeMode === "appstore"
        ? price * 0.15
        : 0;
  const netProfit = Math.max(0, price - cost - gatewayFee);
  const netMarginPct = (netProfit / price) * 100;
  const markupPct = ((price - cost) / cost) * 100;

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      {/* Top Sliders & Gateway Selector */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr auto",
          gap: 16,
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 6,
            }}
          >
            <span>Unit Cost (COGS)</span>
            <b style={{ color: "#fff", fontFamily: "var(--mono)" }}>${cost.toFixed(2)}</b>
          </div>
          <input
            type="range"
            min={5}
            max={120}
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
            style={{ width: "100%", accentColor: "#10b981", cursor: "pointer" }}
          />
        </div>

        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 12,
              color: "rgba(255,255,255,0.7)",
              marginBottom: 6,
            }}
          >
            <span>Target Gross Margin</span>
            <b style={{ color: "#34d399", fontFamily: "var(--mono)" }}>{targetMargin}%</b>
          </div>
          <input
            type="range"
            min={25}
            max={85}
            value={targetMargin}
            onChange={(e) => setTargetMargin(Number(e.target.value))}
            style={{ width: "100%", accentColor: "#10b981", cursor: "pointer" }}
          />
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          {(
            [
              { id: "stripe", label: "Stripe 2.9%" },
              { id: "appstore", label: "App Store 15%" },
              { id: "none", label: "No Fee" },
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setFeeMode(f.id)}
              style={{
                background: feeMode === f.id ? "#10b981" : "rgba(255,255,255,0.06)",
                color: feeMode === f.id ? "#04160f" : "rgba(255,255,255,0.72)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "5px 11px",
                fontSize: 11.5,
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stacked Revenue Waterfall Bar */}
      <div
        style={{
          padding: 14,
          borderRadius: 12,
          background: "rgba(0,0,0,0.34)",
          border: "1px solid rgba(255,255,255,0.08)",
          marginBottom: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11.5,
            fontFamily: "var(--mono)",
            marginBottom: 8,
          }}
        >
          <span style={{ color: "#94a3b8" }}>■ COGS ${cost.toFixed(2)}</span>
          <span style={{ color: "#fbbf24" }}>■ Fee ${gatewayFee.toFixed(2)}</span>
          <span style={{ color: "#34d399" }}>
            ■ Net Profit ${netProfit.toFixed(2)} ({netMarginPct.toFixed(1)}%)
          </span>
        </div>
        <div
          style={{
            height: 18,
            borderRadius: 99,
            overflow: "hidden",
            display: "flex",
            gap: 3,
            background: "rgba(255,255,255,0.05)",
            padding: 3,
          }}
        >
          <div
            style={{
              flex: cost,
              background: "#64748b",
              borderRadius: 99,
              transition: "all 0.25s ease",
            }}
          />
          {gatewayFee > 0 && (
            <div
              style={{
                flex: gatewayFee,
                background: "#f59e0b",
                borderRadius: 99,
                transition: "all 0.25s ease",
              }}
            />
          )}
          <div
            style={{
              flex: netProfit,
              background: "#10b981",
              borderRadius: 99,
              transition: "all 0.25s ease",
            }}
          />
        </div>
      </div>

      {/* Bottom KPI Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 8,
          fontFamily: "var(--mono)",
        }}
      >
        {[
          { k: "SELLING PRICE", v: `$${price.toFixed(2)}`, c: "#fff" },
          { k: "MARKUP %", v: `${markupPct.toFixed(1)}%`, c: "#93c5fd" },
          { k: "NET PROFIT / UNIT", v: `$${netProfit.toFixed(2)}`, c: "#34d399" },
          {
            k: "1,000 UNITS NET",
            v: `$${Math.round(netProfit * 1000).toLocaleString()}`,
            c: "#6ee7b7",
          },
        ].map((cell) => (
          <div
            key={cell.k}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              background: "rgba(255,255,255,0.035)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.46)", marginBottom: 4 }}>
              {cell.k}
            </div>
            <div style={{ fontSize: 15, fontWeight: 800, color: cell.c }}>{cell.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "margincalc",
  name: "MarginCalc",
  glyph: "%",
  price: MARGINCALC_PRICE,
  downloadUrl: downloadUrlFor("margincalc"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f4f7f5",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#e6ede9",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(16, 185, 129, 0.34)",
    "--stage-glow-2": "rgba(245, 158, 11, 0.22)",
    "--stage-bg-1": "#081912",
    "--stage-bg-2": "#040c08",
  } as React.CSSProperties,
  eyebrow: "Unit Economics & Pricing Studio for macOS",
  heroTitleMain: "Price for real profit,",
  heroTitleSerif: "not vanity revenue.",
  heroSub:
    "Confusing markup with gross margin — or forgetting Stripe and App Store fees — silently erodes your take-home profit. MarginCalc models COGS, discounts, and payment fees live.",
  heroNote: `macOS 14+ · Native Swift Financial Studio · One-time ${MARGINCALC_PRICE} purchase, no subscription`,
  menubarLeft: ["Margin", "Markup", "Discounts", "Break-Even"],
  menubarStatus: "65.0% Gross · 61.7% Net",
  windowTitle: "MarginCalc — Unit Economics & Waterfall Studio",
  windowBadge: "Real-Time Fee Modeling",
  heroStage: <MarginCalcStage />,
  statementMain: "A 50% markup is only a 33.3% gross margin.",
  statementSerif: "Never mix them up again.",
  statementDim: "See every dollar of net take-home before you publish a price.",
  ticker: [
    `One-time purchase (${MARGINCALC_PRICE})`,
    "Margin vs. Markup lock",
    "Stripe & App Store fee presets",
    "Promo discount stress-test",
    "Break-even volume solver",
    "Multi-tier wholesale tables",
    "100% offline privacy",
  ],
  sceneEyebrow: "Built for founders & merchants",
  sceneTitleMain: "Every pricing lever,",
  sceneTitleSerif: "in one clean window.",
  sceneSub:
    "Whether you are pricing a standalone macOS app, a Shopify physical product, or an agency retainer, MarginCalc shows your true net bottom line immediately.",
  scenes: [
    {
      tag: "Margin vs Markup",
      eyebrow: "Bidirectional Solver",
      title: "Edit Cost, Price, Margin %, or Markup % in any order.",
      detail:
        "Type any two numbers and the other two solve instantaneously — so you never have to remember whether to divide by cost or revenue.",
      badge: "Instant 4-Way Lock",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(16, 185, 129, 0.14)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#a7f3d0",
          }}
        >
          Cost $28.00 + 65% Gross Margin &rarr; Retail $80.00 (185.7% Markup)
        </div>
      ),
    },
    {
      tag: "Gateway Fees",
      eyebrow: "Stripe · PayPal · App Store",
      title: "See what payment processors actually take from each sale.",
      detail:
        "Toggle Stripe (2.9% + 30¢), App Store Small Business (15%), or custom merchant rates to see net profit after fees.",
      badge: "Net Take-Home",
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
          $80.00 Sale - $2.62 Stripe Fee - $28.00 COGS = $49.38 Net Profit
        </div>
      ),
    },
    {
      tag: "Promo Impact",
      eyebrow: "Discount Stress Test",
      title: "Know how many extra sales a 20% Black Friday code requires.",
      detail:
        "Cutting price by 20% on a 40% margin product requires 100% more unit volume just to make the same profit. MarginCalc graphs the exact threshold.",
      badge: "Volume Multiplier",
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
          20% Discount at 50% Margin &rarr; Needs +67% unit volume to break even
        </div>
      ),
    },
    {
      tag: "Break-Even",
      eyebrow: "Fixed Cost Runway",
      title: "Enter your monthly overhead to see how many units cover rent.",
      detail:
        "Divide fixed monthly costs by net contribution margin per unit to see your exact break-even sales target.",
      badge: "Unit Goal",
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
          $4,500 Monthly Overhead / $49.38 Net Unit = 92 Sales to Break Even
        </div>
      ),
    },
  ],
  ambientPill: "Zero Spreadsheets",
  ambientTitle: "Faster than opening Numbers or Excel when quoting a client.",
  ambientSub: "Slide. Solve. Quote.",
  ambientPrivacy: "100% local financial data · Zero cloud sync",
  aboutIntroMain: "Pricing decisions shouldn’t happen on a scratchpad:",
  aboutIntroSerif: "or inside a broken spreadsheet formula.",
  aboutIntroTail:
    "MarginCalc is a tactile native macOS pricing instrument built for indie software makers, e-commerce founders, and agencies.",
  bentoDarkTitle: "Exact decimal financial math:",
  bentoDarkMuted:
    "uses 128-bit base-10 Decimal arithmetic in Swift so currency rounding never drifts by a cent.",
  bentoToggleLabel: "Include Stripe Fee",
  bentoTogglePillOff: "Gross Margin Only",
  bentoTogglePillOn: "Net After 2.9% + 30¢",
  bentoGlassLabel: "Tactile unit economics studio",
  bentoStatBig: "128-bit",
  bentoStatTitle: "Base-10 Decimal precision",
  bentoStatDesc:
    "Zero IEEE-754 floating-point rounding bugs across multi-thousand unit quotes.",
  bentoRows: [
    { label: "Gross Margin", dots: 5, val: "(P-C)/P" },
    { label: "Markup %", dots: 5, val: "(P-C)/C" },
    { label: "Gateway Fees", dots: 4, val: "Built-In" },
  ],
  bentoTiles: [
    { icon: "%", label: "Margin Lock", hot: true },
    { icon: "💳", label: "Fee Presets" },
    { icon: "🏷", label: "Discount Sim" },
    { icon: "⚖️", label: "Break-Even" },
  ],
  bentoNumBig: "0¢",
  bentoNumTitle: "Rounding drift",
  bentoNumDesc:
    "Banker’s rounding and tax-inclusive / exclusive modes built in.",
  specs: [
    { v: "4", u: "variables", l: "Cost, Revenue, Gross Margin %, and Markup % solved in any direction." },
    { v: "5", u: "fee presets", l: "Stripe, PayPal, Shopify Payments, App Store 15%/30%, plus custom rates." },
    { v: "128", u: "-bit", l: "Native Foundation Decimal engine for cent-exact financial accuracy." },
    { v: "0", u: "cloud", l: "Your wholesale costs and profit margins stay strictly on your Mac." },
    { v: "14+", u: "macOS", l: "Native Swift & SwiftUI app for Apple Silicon and Intel Macs." },
    { v: MARGINCALC_PRICE, u: "once", l: "One-time standalone purchase. Pays for itself on your very first quote." },
  ],
  accordion: [
    {
      label: "Waterfall",
      eyebrow: "Visual Breakdown",
      titleMain: "See where every",
      titleSerif: "dollar actually goes.",
      desc: "Watch COGS, payment processing fees, discounts, and net profit resize proportionally as you drag the price slider.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          $80.00 Retail = $28.00 COGS + $2.62 Fee + $49.38 Net Profit
        </div>
      ),
    },
    {
      label: "Discounts",
      eyebrow: "Sale Simulator",
      titleMain: "Test promo codes",
      titleSerif: "before you launch.",
      desc: "See the exact impact of a 15%, 25%, or 40% discount code on your net unit take-home before running a campaign.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#fde68a" }}>
          -25% Promo on $80.00 &rarr; $60.00 Sale &middot; $29.96 Net (49.9%)
        </div>
      ),
    },
    {
      label: "Tiers",
      eyebrow: "Volume & Wholesale",
      titleMain: "Compare 1, 100,",
      titleSerif: "and 1,000 units.",
      desc: "Generate clean volume-tier tables and copy them as Markdown or CSV for proposals and investor decks.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#93c5fd" }}>
          100 units: $4,938 net &middot; 1,000 units: $49,380 net
        </div>
      ),
    },
  ],
  stepsHeadMain: "Slide cost.",
  stepsHeadSerif: "Know your price.",
  steps: [
    {
      num: "01.",
      title: "Enter your unit cost or COGS.",
      desc: "Type or slide your landed unit cost, fulfillment fee, or hourly delivery cost.",
    },
    {
      num: "02.",
      title: "Dial in your target gross margin.",
      desc: "MarginCalc immediately computes the required selling price and equivalent markup percentage.",
    },
    {
      num: "03.",
      title: "Toggle your payment processor fee.",
      desc: "Apply Stripe, App Store, or custom merchant fees to verify your true net profit per sale.",
    },
    {
      num: "04.",
      title: "Copy the pricing table to your brief.",
      desc: "Export your unit economics breakdown in one click.",
    },
  ],
  faqs: [
    {
      q: "Is MarginCalc a one-time standalone purchase?",
      a: `Yes. MarginCalc is ${MARGINCALC_PRICE} once for a lifetime standalone license — no subscriptions and no bundle packs.`,
    },
    {
      q: "What is the difference between Margin and Markup?",
      a: "Gross Margin is profit divided by Selling Price ((Price - Cost) / Price), whereas Markup is profit divided by Cost ((Price - Cost) / Cost). MarginCalc displays and locks both simultaneously.",
    },
    {
      q: "Can I enter custom payment processor fees?",
      a: "Yes. Alongside presets for Stripe and Apple App Store, you can configure any custom percentage + fixed cent fee.",
    },
    {
      q: "Is my financial data stored in the cloud?",
      a: "Never. MarginCalc runs 100% locally on your Mac with zero network connections.",
    },
  ],
  priceDesc:
    `A permanent unit-economics and profit margin studio for macOS. Pay ${MARGINCALC_PRICE} once, own it forever.`,
  priceFeats: [
    "Simultaneous Cost, Price, Gross Margin & Markup solver",
    "Visual revenue waterfall with COGS & gateway fees",
    "Built-in Stripe, PayPal & App Store fee presets",
    "Promo discount & break-even unit volume simulator",
    "128-bit base-10 Decimal financial precision",
    "One-click Markdown & CSV pricing table export",
    `One-time ${MARGINCALC_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "Protect your margin.",
  finalTitleSerif: "On every single sale.",
  footerEyebrow: "Unit economics & pricing studio",
  footerStatementMain: "Every price, markup, discount, and fee",
  footerStatementDim: "— down to the exact cent —",
  footerStatementTail: "modeled locally on your Mac.",
  siblingLinks: craftSiblingLinks(["datecalc", "timestamp", "qrforge", "notchly"]),
};

export default function MarginCalcSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
