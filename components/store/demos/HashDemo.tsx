"use client";

import { useRef, useState } from "react";
import { Rows } from "./Rows";

const KINDS = ["SHA-256", "SHA-512", "SHA-384", "SHA-1"];
const LIMIT = 200 * 1024 * 1024;

export default function HashDemo() {
  const [name, setName] = useState("");
  const [sums, setSums] = useState<[string, string][]>([]);
  const [expected, setExpected] = useState("");
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const latest = useRef(0);

  async function read(file?: File) {
    if (!file) return;
    const turn = ++latest.current;
    setName(file.name);
    setSums([]);
    if (file.size > LIMIT) return setNote("This file is too big for a browser page. The app has no such limit.");
    setNote("Reading…");
    try {
      const bytes = await file.arrayBuffer();
      const found = await Promise.all(KINDS.map(async (kind): Promise<[string, string]> => [kind, [...new Uint8Array(await crypto.subtle.digest(kind, bytes))].map((b) => b.toString(16).padStart(2, "0")).join("")]));
      if (turn !== latest.current) return;
      setSums(found);
      setNote("");
    } catch {
      if (turn === latest.current) setNote("This file could not be read.");
    }
  }

  const wanted = expected.trim().split(/\s+/)[0].toLowerCase();
  const known = /^[0-9a-f]+$/.test(wanted) && [40, 64, 96, 128].includes(wanted.length);
  const match = sums.find(([, sum]) => sum === wanted);

  return (
    <div className="st-demo" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); read(e.dataTransfer.files[0]); }}>
      <div className="st-row">
        <button className="st-btn" type="button" onClick={() => input.current?.click()}>Choose a file</button>
        <span className="st-soft" aria-live="polite">{name || "or drop one here"} {note}</span>
        <input ref={input} type="file" hidden onChange={(e) => read(e.target.files?.[0])} />
      </div>
      <div className="st-field">
        <label htmlFor="hash-in">Checksum from the download page</label>
        <input id="hash-in" className="mono" type="text" spellCheck={false} autoComplete="off" value={expected} onChange={(e) => setExpected(e.target.value)} />
      </div>
      <div aria-live="polite">
        {wanted && !known && <p className="st-bad">{/^[0-9a-f]{32}$/.test(wanted) ? "This looks like MD5. Browsers cannot check it, but the app can." : "That is not a checksum. Copy the long line of numbers and the letters a to f."}</p>}
        {known && sums.length > 0 && (match ? <p className="st-good"><strong>It matches.</strong> The {match[0]} is the same as the one you pasted.</p> : <p className="st-bad"><strong>It does not match.</strong> This is not the file the page describes. Download it again.</p>)}
      </div>
      {sums.length > 0 && <Rows rows={sums} />}
    </div>
  );
}
