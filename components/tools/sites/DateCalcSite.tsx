"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const DATECALC_PRICE = craftProductPrice("datecalc");

interface HorizonPreset {
  id: string;
  label: string;
  start: string;
  end: string;
  calDays: number;
  workDays: number;
  weekends: number;
  holidays: number;
  weeks: string;
}

const HORIZONS: HorizonPreset[] = [
  {
    id: "launch",
    label: "Q3 Product Launch",
    start: "Mon, 12 May 2025",
    end: "Fri, 15 Aug 2025",
    calDays: 95,
    workDays: 67,
    weekends: 26,
    holidays: 2,
    weeks: "13 weeks, 4 days",
  },
  {
    id: "sprint",
    label: "2-Week Sprint",
    start: "Mon, 02 Jun 2025",
    end: "Fri, 13 Jun 2025",
    calDays: 11,
    workDays: 9,
    weekends: 2,
    holidays: 0,
    weeks: "1 week, 4 days",
  },
  {
    id: "notice",
    label: "90-Day Contract Notice",
    start: "Tue, 01 Jul 2025",
    end: "Mon, 29 Sep 2025",
    calDays: 90,
    workDays: 63,
    weekends: 26,
    holidays: 1,
    weeks: "12 weeks, 6 days",
  },
];

function DateCalcStage() {
  const [presetId, setPresetId] = useState("launch");
  const [excludeWeekends, setExcludeWeekends] = useState(true);
  const [skipHolidays, setSkipHolidays] = useState(true);

  const h = HORIZONS.find((x) => x.id === presetId) ?? HORIZONS[0];
  const effectiveDays =
    h.calDays - (excludeWeekends ? h.weekends : 0) - (skipHolidays ? h.holidays : 0);

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      {/* Top Presets & Toggles */}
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
          {HORIZONS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setPresetId(item.id)}
              style={{
                background: presetId === item.id ? "#3b82f6" : "rgba(255,255,255,0.06)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "5px 13px",
                fontSize: 12,
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            onClick={() => setExcludeWeekends(!excludeWeekends)}
            style={{
              background: excludeWeekends ? "rgba(59, 130, 246, 0.22)" : "rgba(255,255,255,0.05)",
              color: excludeWeekends ? "#93c5fd" : "rgba(255,255,255,0.55)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 99,
              padding: "4px 11px",
              fontSize: 11.5,
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            {excludeWeekends ? "✓ Exclude Weekends" : "Include Weekends"}
          </button>
          <button
            type="button"
            onClick={() => setSkipHolidays(!skipHolidays)}
            style={{
              background: skipHolidays ? "rgba(16, 185, 129, 0.2)" : "rgba(255,255,255,0.05)",
              color: skipHolidays ? "#6ee7b7" : "rgba(255,255,255,0.55)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 99,
              padding: "4px 11px",
              fontSize: 11.5,
              fontWeight: 650,
              cursor: "pointer",
            }}
          >
            {skipHolidays ? "✓ Skip Holidays" : "Include Holidays"}
          </button>
        </div>
      </div>

      {/* Main Horizon Ribbon Card */}
      <div
        style={{
          padding: 16,
          borderRadius: 14,
          background: "rgba(255,255,255,0.035)",
          border: "1px solid rgba(255,255,255,0.08)",
          marginBottom: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 12,
          }}
        >
          <div>
            <span
              style={{
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "-0.03em",
                color: "#fff",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {effectiveDays} {excludeWeekends ? "Working Days" : "Calendar Days"}
            </span>
            <span style={{ marginLeft: 10, fontSize: 12.5, color: "#93c5fd" }}>
              ({h.weeks})
            </span>
          </div>
          <div style={{ fontFamily: "var(--mono)", fontSize: 12, color: "rgba(255,255,255,0.68)" }}>
            {h.start} &rarr; {h.end}
          </div>
        </div>

        {/* Visual Day Strip */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(28, 1fr)", gap: 4 }}>
          {Array.from({ length: 28 }).map((_, idx) => {
            const isWeekend = idx % 7 === 5 || idx % 7 === 6;
            const isHoliday = idx === 14;
            const muted = (isWeekend && excludeWeekends) || (isHoliday && skipHolidays);
            return (
              <div
                key={idx}
                style={{
                  height: 18,
                  borderRadius: 4,
                  background: isHoliday
                    ? "#f59e0b"
                    : isWeekend
                      ? "rgba(255,255,255,0.18)"
                      : "#3b82f6",
                  opacity: muted ? 0.22 : 0.9,
                  transition: "all 0.2s ease",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Breakdown Metrics */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 8,
          fontFamily: "var(--mono)",
        }}
      >
        {[
          { k: "TOTAL CALENDAR", v: `${h.calDays} days`, c: "#fff" },
          { k: "WORKING DAYS", v: `${h.workDays} days`, c: "#60a5fa" },
          { k: "WEEKEND DAYS", v: `${h.weekends} days`, c: "rgba(255,255,255,0.6)" },
          { k: "HOLIDAYS SKIPPED", v: `${h.holidays} days`, c: "#fbbf24" },
        ].map((m) => (
          <div
            key={m.k}
            style={{
              padding: "9px 12px",
              borderRadius: 10,
              background: "rgba(0,0,0,0.32)",
              border: "1px solid rgba(255,255,255,0.06)",
            }}
          >
            <div style={{ fontSize: 10, color: "rgba(255,255,255,0.45)", marginBottom: 3 }}>
              {m.k}
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: m.c }}>{m.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "datecalc",
  name: "DateCalc",
  glyph: "📅",
  price: DATECALC_PRICE,
  downloadUrl: downloadUrlFor("datecalc"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f4f6f9",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#e7ecf3",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(59, 130, 246, 0.34)",
    "--stage-glow-2": "rgba(16, 185, 129, 0.22)",
    "--stage-bg-1": "#0b1528",
    "--stage-bg-2": "#050a14",
  } as React.CSSProperties,
  eyebrow: "Native macOS Calendar & Business Day Planner",
  heroTitleMain: "Count working days,",
  heroTitleSerif: "not finger knuckles.",
  heroSub:
    "Know exactly how many working days remain before launch, or what date falls 45 business days from today — with weekends and public holidays automatically excluded.",
  heroNote: `macOS 14+ · Native Calendar Engine · One-time ${DATECALC_PRICE} purchase, no subscription`,
  menubarLeft: ["Span", "Offset", "Working Days", "ISO Weeks"],
  menubarStatus: "67 Working Days to Q3",
  windowTitle: "DateCalc — Calendar & Sprint Horizon",
  windowBadge: "ISO-8601 & Holiday Aware",
  heroStage: <DateCalcStage />,
  statementMain: "90 calendar days is only 63 actual working days.",
  statementSerif: "Plan for the days you actually have.",
  statementDim: "Before committing to a deadline.",
  ticker: [
    `One-time purchase (${DATECALC_PRICE})`,
    "Business day span calculator",
    "+/- N working days offset",
    "Weekend & holiday exclusion",
    "ISO-8601 week numbers",
    "Years / months / days breakdown",
    "100% offline native app",
  ],
  sceneEyebrow: "Built for PMs, engineers & legal",
  sceneTitleMain: "Every deadline question,",
  sceneTitleSerif: "answered in a glance.",
  sceneSub:
    "Whether you are sizing a two-month engineering roadmap, verifying a 30-business-day contract notice window, or checking ISO week numbers, DateCalc makes calendar math effortless.",
  scenes: [
    {
      tag: "Working Days",
      eyebrow: "Sprint & Roadmap Sizing",
      title: "See how many actual shipping days exist between two dates.",
      detail:
        "Exclude Saturdays, Sundays, and regional bank holidays automatically so your sprint capacity matches reality.",
      badge: "Weekends & Holidays",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(59, 130, 246, 0.14)",
            border: "1px solid rgba(59, 130, 246, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#bfdbfe",
          }}
        >
          12 May &rarr; 15 Aug: 95 Calendar Days = 67 Working Days
        </div>
      ),
    },
    {
      tag: "Add / Subtract",
      eyebrow: "Forward & Backward Offset",
      title: "Find the exact date 45 business days or 18 weeks from today.",
      detail:
        "Type +45 business days or -90 calendar days and DateCalc lands on the exact target weekday, skipping weekends along the way.",
      badge: "+/- Business Days",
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
          Today + 30 Business Days &rarr; Thu, 28 Aug 2025 (Week 35)
        </div>
      ),
    },
    {
      tag: "ISO Weeks",
      eyebrow: "Quarterly & Weekly Planning",
      title: "Jump by ISO-8601 week number (W01–W53) and fiscal quarter.",
      detail:
        "When a roadmap says ‘Shipping in W34’, DateCalc shows the exact Monday-to-Friday date range immediately.",
      badge: "W01 – W53",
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
          2025-W34 &rarr; Mon 18 Aug 2025 – Sun 24 Aug 2025 (Q3)
        </div>
      ),
    },
    {
      tag: "Exact Age & Span",
      eyebrow: "Years · Months · Days",
      title: "Decompose long multi-year spans into exact years, months, and days.",
      detail:
        "Handles leap years (Feb 29) and varying month lengths accurately using Apple’s native Gregorian calendar math.",
      badge: "Leap-Year Exact",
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
          Span: 2 years, 4 months, 18 days (870 total days)
        </div>
      ),
    },
  ],
  ambientPill: "Pinned Countdowns",
  ambientTitle: "Pin your next launch date and watch remaining working days tick down.",
  ambientSub: "Clear. Calm. Accurate.",
  ambientPrivacy: "100% local calendar math · Zero cloud accounts",
  aboutIntroMain: "Counting weeks on a wall calendar or writing spreadsheet formulas:",
  aboutIntroSerif: "wastes time every single week.",
  aboutIntroTail:
    "DateCalc is a dedicated, tactile macOS date calculator that respects weekends, holidays, and ISO weeks.",
  bentoDarkTitle: "Native Gregorian & ISO engine:",
  bentoDarkMuted:
    "calculates exact working day spans, leap-year transitions, and custom weekend schedules without rounding errors.",
  bentoToggleLabel: "Skip Holidays",
  bentoTogglePillOff: "Weekends Only",
  bentoTogglePillOn: "Weekends + Holidays Excluded",
  bentoGlassLabel: "Tactile sprint & deadline planner",
  bentoStatBig: "100%",
  bentoStatTitle: "Leap-year & DST safe",
  bentoStatDesc:
    "Built on macOS Foundation Calendar for exact date arithmetic across any century.",
  bentoRows: [
    { label: "Working Days", dots: 5, val: "Mon–Fri" },
    { label: "ISO Weeks", dots: 5, val: "W01–W53" },
    { label: "Holidays", dots: 4, val: "Custom" },
  ],
  bentoTiles: [
    { icon: "📅", label: "Work Days", hot: true },
    { icon: "➕", label: "+/- Offset" },
    { icon: "🗓", label: "ISO Weeks" },
    { icon: "🏖", label: "Holidays" },
  ],
  bentoNumBig: "52",
  bentoNumTitle: "ISO weeks mapped",
  bentoNumDesc:
    "Instant lookup for any ISO-8601 week number, day-of-year, or quarter.",
  specs: [
    { v: "2", u: "modes", l: "Calculate exact spans between two dates or add/subtract N days from a anchor date." },
    { v: "7", u: "weekdays", l: "Customize which days count as your workweek (Mon–Fri, Sun–Thu, or 6-day)." },
    { v: "53", u: "ISO weeks", l: "Full ISO-8601 week number, quarter, and day-of-year (1–366) telemetry." },
    { v: "0", u: "telemetry", l: "Runs completely offline on your Mac with zero tracking." },
    { v: "14+", u: "macOS", l: "Native Swift & SwiftUI binary for Apple Silicon and Intel Macs." },
    { v: DATECALC_PRICE, u: "once", l: "Standalone lifetime purchase. No subscriptions, no bundles." },
  ],
  accordion: [
    {
      label: "Business Days",
      eyebrow: "Realistic Timelines",
      titleMain: "Strip out weekends",
      titleSerif: "and bank holidays.",
      desc: "See the true number of engineering or legal business days between today and your target milestone.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#93c5fd" }}>
          95 Calendar Days &rarr; 67 Working Days (26 Weekend + 2 Holidays)
        </div>
      ),
    },
    {
      label: "Offsets",
      eyebrow: "Target Date Finder",
      titleMain: "Add 60 business days.",
      titleSerif: "Land on a weekday.",
      desc: "Never accidentally schedule a contract deadline or renewal reminder on a Sunday or holiday again.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          +60 Business Days &rarr; Lands on Tue, 23 Sep 2025
        </div>
      ),
    },
    {
      label: "Breakdown",
      eyebrow: "Multi-Unit Summary",
      titleMain: "Years, months, weeks,",
      titleSerif: "and hours at once.",
      desc: "Copy clean human summaries for project briefs, legal filings, or sprint retrospectives.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#fde68a" }}>
          13 weeks, 4 days &middot; 67 working days &middot; 536 working hours
        </div>
      ),
    },
  ],
  stepsHeadMain: "Pick two dates.",
  stepsHeadSerif: "Know the real span.",
  steps: [
    {
      num: "01.",
      title: "Select your start and end dates (or offset).",
      desc: "Click the visual calendar or type natural dates and day counts.",
    },
    {
      num: "02.",
      title: "Toggle Exclude Weekends & Holidays.",
      desc: "Watch the visual horizon ribbon dim non-working days and recalculate your net working days.",
    },
    {
      num: "03.",
      title: "Check the ISO week and quarter.",
      desc: "Align your target date with your team’s quarterly OKRs and weekly sprint cadence.",
    },
    {
      num: "04.",
      title: "Copy the date or breakdown in one click.",
      desc: "Paste the formatted target date or working-day breakdown straight into Linear, Notion, or Slack.",
    },
  ],
  faqs: [
    {
      q: "Is DateCalc a one-time standalone purchase?",
      a: `Yes. DateCalc is ${DATECALC_PRICE} once for a lifetime standalone license — no subscriptions and no bundle packs.`,
    },
    {
      q: "Can I customize which days are considered the weekend?",
      a: "Yes. While Saturday–Sunday is the default, you can configure custom workdays (such as Sunday–Thursday or Monday–Saturday) and custom holiday lists.",
    },
    {
      q: "Does it handle leap years accurately?",
      a: "Yes. DateCalc uses macOS’s native Gregorian calendar engine, accounting for every leap year and month-length variation.",
    },
    {
      q: "Does it require an internet connection?",
      a: "Never. DateCalc is 100% offline.",
    },
  ],
  priceDesc:
    `A permanent, distraction-free business day and deadline calculator for macOS. Just ${DATECALC_PRICE} once.`,
  priceFeats: [
    "Exact calendar-day & business-day span calculation",
    "Forward & backward +/- N business day date finder",
    "Automatic weekend & custom public holiday exclusion",
    "ISO-8601 week number, day-of-year & fiscal quarter view",
    "Years, months, weeks, days & working-hours decomposition",
    "100% offline native Swift app for macOS",
    `One-time ${DATECALC_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "Plan with real working days.",
  finalTitleSerif: `Get DateCalc for ${DATECALC_PRICE}.`,
  footerEyebrow: "Calendar & business day planner",
  footerStatementMain: "Every sprint, contract window, and launch date",
  footerStatementDim: "— minus weekends and holidays —",
  footerStatementTail: "calculated cleanly on your Mac.",
  siblingLinks: craftSiblingLinks(["timestamp", "margincalc", "notchly", "textdiff"]),
};

export default function DateCalcSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
