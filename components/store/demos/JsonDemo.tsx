"use client";

import { useMemo, useState } from "react";
import { formatJson, JsonProblem, parseJson, type Node } from "./json";

const SAMPLE = `{"order":"TX-2048","paid":true,"total":58.50,"customer":{"name":"Asha Rao","city":"Pune"},"items":[{"sku":"desk-lamp","price":49.50},{"sku":"usb-c-cable","price":9.00}],"coupon":null}`;
const LIMIT = 200_000;

function Branch({ name, node }: { name: string; node: Node }) {
  if (node.kind !== "object" && node.kind !== "array") {
    return <div className="leaf">{name} <em>{node.kind === "string" ? node.text || "(empty)" : node.text}</em></div>;
  }
  const children: [string, Node][] = node.kind === "object" ? node.items : node.items.map((n, i) => [String(i), n]);
  return (
    <details open>
      <summary>{name} <em>{children.length} {node.kind === "object" ? (children.length === 1 ? "key" : "keys") : children.length === 1 ? "item" : "items"}</em></summary>
      <div>{children.slice(0, 200).map(([k, n], i) => <Branch key={i} name={k} node={n} />)}</div>
    </details>
  );
}

export default function JsonDemo() {
  const [text, setText] = useState(SAMPLE);
  const result = useMemo(() => {
    if (!text.trim()) return { empty: true as const };
    if (text.length > LIMIT) return { problem: "This is too long for the demo. The app opens much larger files." };
    try {
      return { root: parseJson(text) };
    } catch (e) {
      if (!(e instanceof JsonProblem)) throw e;
      return { problem: `Line ${e.line}, column ${e.column}. ${e.message}` };
    }
  }, [text]);

  return (
    <div className="st-demo">
      <div className="st-two" style={{ gap: 20 }}>
        <div className="st-field">
          <label htmlFor="json-in">Your JSON</label>
          <textarea id="json-in" rows={14} spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} />
          <div className="st-row">
            <button className="st-btn" type="button" disabled={!result.root} onClick={() => result.root && setText(formatJson(result.root))}>Format</button>
            <button className="st-btn plain" type="button" style={{ background: "#fff" }} onClick={() => setText(SAMPLE.replace('9.00}]', '9.00},]'))}>Show an error</button>
          </div>
        </div>
        <div className="st-field" aria-live="polite">
          <span className="st-label">Outline</span>
          {result.problem && <p className="st-bad">{result.problem}</p>}
          {result.empty && <p className="st-soft">Paste some JSON on the left.</p>}
          {result.root && <div className="st-tree mono"><Branch name="root" node={result.root} /></div>}
        </div>
      </div>
    </div>
  );
}
