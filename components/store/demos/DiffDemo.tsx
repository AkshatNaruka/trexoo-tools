"use client";

import { useMemo, useState } from "react";
import { diffLines } from "./diff";

const BEFORE = "Delivery within 30 days.\nPayment is due on receipt.\nEither side may cancel in writing.";
const AFTER = "Delivery within 45 days.\nPayment is due within 15 days of receipt.\nEither side may cancel in writing.\nA late fee of 2% applies each month.";
const LIMIT = 600;

export default function DiffDemo() {
  const [before, setBefore] = useState(BEFORE);
  const [after, setAfter] = useState(AFTER);
  const tooLong = Math.max(before.split("\n").length, after.split("\n").length) > LIMIT || before.length + after.length > 60_000;
  const lines = useMemo(() => (tooLong ? [] : diffLines(before, after)), [before, after, tooLong]);
  const count = (kind: string) => lines.filter((l) => l.kind === kind).length;

  return (
    <div className="st-demo">
      <div className="st-two" style={{ gap: 20 }}>
        <div className="st-field"><label htmlFor="diff-a">Original</label><textarea id="diff-a" rows={6} value={before} onChange={(e) => setBefore(e.target.value)} /></div>
        <div className="st-field"><label htmlFor="diff-b">Changed</label><textarea id="diff-b" rows={6} value={after} onChange={(e) => setAfter(e.target.value)} /></div>
      </div>
      {tooLong ? <p className="st-bad">This is too long for the demo. The app takes much longer texts.</p> : (
        <>
          <p aria-live="polite">{count("add") + count("del") === 0 ? "The two texts are the same." : `${count("add")} added, ${count("del")} removed, ${count("same")} the same.`}</p>
          <div className="st-diff mono">
            {lines.map((line, i) => (
              <p key={i} className={line.kind}>{line.parts.map((part, k) => (part.changed ? <mark key={k}>{part.text}</mark> : part.text))}</p>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
