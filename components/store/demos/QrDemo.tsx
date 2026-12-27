"use client";

import qrcode from "qrcode-generator";
import { useMemo, useState } from "react";

const QUIET = 4; // Scanners need this much empty space around a code.

export default function QrDemo() {
  const [text, setText] = useState("https://example.com");
  const [dark, setDark] = useState("#1d1d1f");

  const code = useMemo(() => {
    if (!text) return null;
    try {
      const qr = qrcode(0, "M");
      // The library reads one byte per character, so other alphabets go in as UTF-8.
      qr.addData(unescape(encodeURIComponent(text)), "Byte");
      qr.make();
      const n = qr.getModuleCount();
      let path = "";
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.isDark(y, x)) path += `M${x + QUIET} ${y + QUIET}h1v1h-1z`;
      return { side: n + QUIET * 2, path };
    } catch {
      return undefined;
    }
  }, [text]);

  const svg = code && `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${code.side} ${code.side}" shape-rendering="crispEdges"><path fill="#fff" d="M0 0h${code.side}v${code.side}H0z"/><path fill="${dark}" d="${code.path}"/></svg>`;
  const save = (blob: Blob, name: string) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  const png = () => {
    if (!code) return;
    const unit = Math.ceil(1200 / code.side), canvas = document.createElement("canvas"), c = canvas.getContext("2d")!;
    canvas.width = canvas.height = unit * code.side;
    c.fillStyle = "#fff";
    c.fillRect(0, 0, canvas.width, canvas.height);
    c.scale(unit, unit);
    c.fillStyle = dark;
    c.fill(new Path2D(code.path));
    canvas.toBlob((b) => b && save(b, "qr-code.png"));
  };

  return (
    <div className="st-demo">
      <div className="st-two" style={{ gap: 28 }}>
        <div style={{ display: "grid", gap: 20 }}>
          <div className="st-field"><label htmlFor="q-text">Link or text</label><textarea id="q-text" rows={4} spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} /></div>
          <div className="st-field">
            <span className="st-label" id="q-color">Color</span>
            <div className="st-row" role="group" aria-labelledby="q-color" style={{ gap: 8 }}>
              {[["Black", "#1d1d1f"], ["Blue", "#1f4fa3"], ["Green", "#1a5c3a"], ["Red", "#9c1f1f"]].map(([name, value]) => (
                <button key={value} type="button" aria-label={name} title={name} aria-pressed={dark === value} onClick={() => setDark(value)} style={{ width: 42, height: 42, borderRadius: 99, border: "3px solid #fff", outline: dark === value ? `2px solid ${value}` : "none", background: value, cursor: "pointer" }} />
              ))}
            </div>
          </div>
          <div className="st-row">
            <button className="st-btn" type="button" disabled={!code} onClick={png}>Save PNG</button>
            <button className="st-btn plain" type="button" disabled={!code} style={{ background: "#fff" }} onClick={() => svg && save(new Blob([svg], { type: "image/svg+xml" }), "qr-code.svg")}>Save SVG</button>
          </div>
        </div>
        <div aria-live="polite">
          {code ? (
            <svg viewBox={`0 0 ${code.side} ${code.side}`} shapeRendering="crispEdges" role="img" aria-label="Your QR code" style={{ width: "100%", maxWidth: 340, display: "block", margin: "0 auto", borderRadius: 18, background: "#fff" }}><path fill={dark} d={code.path} /></svg>
          ) : <p className={code === undefined ? "st-bad" : "st-soft"}>{code === undefined ? "This is too long for one QR code. Use a shorter text." : "Type a link to start."}</p>}
        </div>
      </div>
    </div>
  );
}
