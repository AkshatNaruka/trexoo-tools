"use client";

import { useState } from "react";
import { Calendar, ArrowRight, ShieldCheck, Clock } from "lucide-react";

export function DateCalcHeroStage() {
  const [startDate, setStartDate] = useState("2026-10-04");
  const [daysToAdd, setDaysToAdd] = useState(30);
  const [excludeWeekends, setExcludeWeekends] = useState(true);

  const start = new Date(startDate);
  let current = new Date(start);
  let added = 0;

  if (!isNaN(start.getTime())) {
    while (added < daysToAdd) {
      current.setDate(current.getDate() + 1);
      const day = current.getDay();
      if (excludeWeekends) {
        if (day !== 0 && day !== 6) {
          added++;
        }
      } else {
        added++;
      }
    }
  }

  const resultFormatted = isNaN(current.getTime())
    ? "Invalid Date"
    : current.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });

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
              DateCalc — Working Business Days & Milestone Chronometer
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11px", color: "var(--accent-emerald)" }}>
            <Calendar size={14} />
            <span>Gregorian Calendar Engine</span>
          </div>
        </div>

        {/* Content */}
        <div style={{ padding: "24px", display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: "24px" }}>
          <div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ display: "block", fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)", marginBottom: "6px" }}>
                START DATE:
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{
                  width: "100%",
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(255, 255, 255, 0.12)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  color: "#ffffff",
                  fontSize: "0.95rem",
                  fontFamily: "var(--font-mono)",
                  outline: "none",
                }}
              />
            </div>

            <div style={{ marginBottom: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                <span style={{ fontSize: "0.75rem", fontFamily: "var(--font-mono)", color: "var(--text-muted)" }}>
                  DURATION OFFSET:
                </span>
                <span style={{ fontSize: "0.95rem", fontWeight: 700, color: "var(--accent-cyan)", fontFamily: "var(--font-mono)" }}>
                  +{daysToAdd} {excludeWeekends ? "Business Days" : "Calendar Days"}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="180"
                value={daysToAdd}
                onChange={(e) => setDaysToAdd(parseInt(e.target.value))}
                style={{ width: "100%", accentColor: "var(--accent-cyan)", cursor: "pointer" }}
              />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <input
                type="checkbox"
                id="weekends"
                checked={excludeWeekends}
                onChange={(e) => setExcludeWeekends(e.target.checked)}
                style={{ accentColor: "var(--accent-emerald)", cursor: "pointer" }}
              />
              <label htmlFor="weekends" style={{ fontSize: "0.8rem", color: "rgba(255, 255, 255, 0.8)", cursor: "pointer" }}>
                Exclude Saturdays and Sundays (Working Days Only)
              </label>
            </div>
          </div>

          {/* Results Display */}
          <div
            style={{
              background: "rgba(255, 255, 255, 0.02)",
              borderRadius: "12px",
              border: "1px solid rgba(255, 255, 255, 0.06)",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "4px" }}>
                TARGET MILESTONE DATE
              </div>
              <div style={{ fontSize: "1.3rem", fontWeight: 800, color: "var(--accent-emerald)", lineHeight: 1.3 }}>
                {resultFormatted}
              </div>
            </div>

            <div style={{ marginTop: "16px", fontSize: "0.75rem", color: "rgba(255, 255, 255, 0.6)", lineHeight: 1.5 }}>
              Zero calendar drift. Accurate calculation across leap years and daylight saving transitions.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
