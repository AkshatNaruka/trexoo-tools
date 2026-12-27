"use client";

import { useState } from "react";
import { Rows } from "./Rows";

const CITIES = [["Los Angeles", "America/Los_Angeles"], ["London", "Europe/London"], ["Kolkata", "Asia/Kolkata"], ["Tokyo", "Asia/Tokyo"]];

function read(text: string): { date: Date; kind: string } | null {
  const t = text.trim();
  if (/^-?\d+(\.\d+)?$/.test(t)) {
    const digits = t.replace("-", "").split(".")[0].length;
    const [kind, perSecond] = digits <= 11 ? (["Seconds", 1] as const) : digits <= 14 ? (["Milliseconds", 1e3] as const) : digits <= 17 ? (["Microseconds", 1e6] as const) : (["Nanoseconds", 1e9] as const);
    const date = new Date((Number(t) / perSecond) * 1000);
    return Number.isNaN(date.getTime()) ? null : { date, kind };
  }
  if (!/\d{4}/.test(t)) return null;
  const date = new Date(/^\d{4}-\d\d-\d\d$/.test(t) ? `${t}T00:00` : t);
  return Number.isNaN(date.getTime()) ? null : { date, kind: "Date" };
}

export default function TimeDemo() {
  const [text, setText] = useState("1767225600");
  const found = read(text);
  const show = (zone?: string) => found!.date.toLocaleString("en-GB", { weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: zone });

  return (
    <div className="st-demo">
      <div className="st-field">
        <label htmlFor="time-in">A timestamp or a date</label>
        <input id="time-in" className="mono" type="text" spellCheck={false} autoComplete="off" value={text} onChange={(e) => setText(e.target.value)} />
      </div>
      <div className="st-row">
        <button type="button" className="st-btn" onClick={() => setText(String(Math.floor(Date.now() / 1000)))}>Now</button>
        <button type="button" className="st-btn plain" style={{ background: "#fff" }} onClick={() => setText("1767225600000000000")}>Nanoseconds</button>
        <button type="button" className="st-btn plain" style={{ background: "#fff" }} onClick={() => setText("Thu, 01 Jan 2026 05:30:00 +0530")}>Date from an email</button>
      </div>
      <div aria-live="polite">
        {found ? (
          <>
            <p className="st-answer">{found.date.toLocaleTimeString("en-GB")}</p>
            <p className="st-soft">{found.date.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })} in your time zone. Read as {found.kind.toLowerCase()}.</p>
          </>
        ) : <p className="st-bad">This is not a time we can read. Try 1767225600 or 2026-01-01.</p>}
      </div>
      {found && (
        <Rows rows={[
          ["UTC", found.date.toISOString().slice(0, 19).replace("T", " ")],
          ["ISO 8601", found.date.toISOString()],
          ["Seconds", String(Math.floor(found.date.getTime() / 1000))],
          ["Milliseconds", String(found.date.getTime())],
          ...CITIES.map(([city, zone]): [string, string] => [city, show(zone)])
        ]} />
      )}
    </div>
  );
}
