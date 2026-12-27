"use client";

import { useState } from "react";
import { Rows } from "./Rows";

const DAY = 86_400_000;
const local = (d: Date) => new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);

export default function DatesDemo() {
  const [from, setFrom] = useState(() => local(new Date()));
  const [to, setTo] = useState(() => local(new Date(Date.now() + 30 * DAY)));
  const [week, setWeek] = useState([1, 2, 3, 4, 5]);
  const [last, setLast] = useState(true);

  // Counted in UTC, where every day has 24 hours.
  const a = Date.parse(`${from}T00:00Z`), b = Date.parse(`${to}T00:00Z`);
  const days = Math.abs(b - a) / DAY + (last ? 1 : 0);
  const valid = Number.isFinite(days) && days < 100_000;
  let working = 0;
  if (valid) for (let i = 0; i < days; i++) if (week.includes(new Date(Math.min(a, b) + i * DAY).getUTCDay())) working++;

  return (
    <div className="st-demo">
      <div className="st-two" style={{ gap: 20 }}>
        <div className="st-field"><label htmlFor="d-from">From</label><input id="d-from" type="date" value={from} onChange={(e) => setFrom(e.target.value)} /></div>
        <div className="st-field"><label htmlFor="d-to">To</label><input id="d-to" type="date" value={to} onChange={(e) => setTo(e.target.value)} /></div>
      </div>
      <fieldset style={{ border: 0 }}>
        <legend className="st-label" style={{ marginBottom: 8 }}>Working days</legend>
        <div className="st-row">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((name, i) => (
            <label key={name}><input type="checkbox" checked={week.includes(i)} onChange={(e) => setWeek(e.target.checked ? [...week, i] : week.filter((d) => d !== i))} />{name}</label>
          ))}
        </div>
      </fieldset>
      <label><input type="checkbox" checked={last} onChange={(e) => setLast(e.target.checked)} />Count the last day too</label>
      <div aria-live="polite">
        {valid ? <p className="st-answer">{working.toLocaleString("en-US")} working {working === 1 ? "day" : "days"}</p> : <p className="st-bad">Choose two dates.</p>}
      </div>
      {valid && <Rows rows={[["All days", days.toLocaleString("en-US")], ["Days off", (days - working).toLocaleString("en-US")], ["In weeks", `${Math.floor(days / 7)} weeks, ${days % 7} days`]]} />}
    </div>
  );
}
