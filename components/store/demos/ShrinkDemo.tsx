"use client";

import { useEffect, useRef, useState } from "react";

const SAMPLE = "/images/demo/moonrise.jpg";
const COMMON = [50, 100, 200, 500];
const size = (n: number) => (n >= 1e6 ? `${(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);

const draw = (picture: ImageBitmap, scale: number, quality: number) => new Promise<Blob | null>((done) => {
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(picture.width * scale));
  canvas.height = Math.max(1, Math.round(picture.height * scale));
  const context = canvas.getContext("2d")!;
  // JPEG has no see-through parts.
  context.fillStyle = "#fff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.imageSmoothingQuality = "high";
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  canvas.toBlob(done, "image/jpeg", quality);
});

/** The best quality that fits, and fewer pixels only when quality alone is not enough. The same steps as in the app. */
async function fit(picture: ImageBitmap, limit: number, go: () => boolean): Promise<Blob | null> {
  // Browsers cannot hold very large pictures.
  let scale = Math.min(1, 4096 / Math.max(picture.width, picture.height));
  for (let round = 0; round < 12 && go(); round++) {
    const least = await draw(picture, scale, 0.5);
    if (!least) return null;
    if (least.size <= limit) {
      let best = least, low = 0.5, high = 0.95;
      for (let i = 0; i < 6 && go(); i++) {
        const middle = (low + high) / 2, blob = await draw(picture, scale, middle);
        if (blob && blob.size <= limit) { best = blob; low = middle; } else high = middle;
      }
      return best;
    }
    scale *= Math.min(0.9, Math.sqrt(limit / least.size));
    if (Math.max(picture.width, picture.height) * scale < 64) return null;
  }
  return null;
}

export default function ShrinkDemo({ start = 200 }: { start?: number }) {
  const [source, setSource] = useState<{ blob: Blob; url: string; name: string } | null>(null);
  const [result, setResult] = useState<{ blob: Blob; url: string } | null>(null);
  const [limit, setLimit] = useState(start);
  const [split, setSplit] = useState(50);
  const [note, setNote] = useState("");
  const input = useRef<HTMLInputElement>(null);

  const open = (blob: Blob, name: string) => {
    setNote("");
    setSource({ blob, name, url: URL.createObjectURL(blob) });
  };
  useEffect(() => {
    fetch(SAMPLE).then((r) => (r.ok ? r.blob() : Promise.reject())).then((b) => open(b, "Moonrise.jpg")).catch(() => setNote("Choose a photo to start."));
  }, []);
  useEffect(() => () => { if (source) URL.revokeObjectURL(source.url); }, [source]);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result.url); }, [result]);

  useEffect(() => {
    if (!source) return;
    let current = true;
    const timer = setTimeout(async () => {
      try {
        // A JPEG that already fits stays exactly as it is.
        const picture = await createImageBitmap(source.blob);
        const small = source.blob.type === "image/jpeg" && source.blob.size <= limit * 1000 ? source.blob : await fit(picture, limit * 1000, () => current);
        picture.close();
        if (!current) return;
        setNote(small ? "" : `Even a tiny version is larger than ${limit} KB.`);
        setResult(small && { blob: small, url: URL.createObjectURL(small) });
      } catch {
        if (current) { setResult(null); setNote("Your browser cannot open this kind of picture. The app opens JPEG, PNG, HEIC, WebP and TIFF."); }
      }
    }, 120);
    return () => { current = false; clearTimeout(timer); };
  }, [source, limit]);

  return (
    <div className="st-demo" onDragOver={(e) => e.preventDefault()} onDrop={(e) => { e.preventDefault(); const f = e.dataTransfer.files[0]; if (f) open(f, f.name); }}>
      <div className="st-two" style={{ gap: 28 }}>
        <div className="st-field">
          <div style={{ position: "relative", borderRadius: 12, overflow: "hidden", background: "#d9d9de", aspectRatio: "16 / 10" }}>
            {result && <img src={result.url} alt="The smaller photo" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />}
            {source && result && <img src={source.url} alt="The original photo" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", clipPath: `inset(0 ${100 - split}% 0 0)` }} />}
            {result && <div aria-hidden="true" style={{ position: "absolute", top: 0, bottom: 0, left: `${split}%`, width: 2, background: "#fff" }} />}
          </div>
          <label htmlFor="s-split" className="st-small">Original on the left, smaller photo on the right</label>
          <input id="s-split" type="range" min={0} max={100} value={split} onChange={(e) => setSplit(Number(e.target.value))} />
        </div>
        <div style={{ display: "grid", gap: 20 }}>
          <div aria-live="polite">
            <p className="st-answer">{result ? `Under ${limit} KB` : note ? "It does not fit" : "…"}</p>
            <p className="st-soft">{note || (source && result ? `${source.name}, ${size(source.blob.size)} to ${size(result.blob.size)}` : "Opening the photo")}</p>
          </div>
          <div className="st-field">
            <label htmlFor="s-limit">Smaller than, in KB</label>
            <div className="st-row" style={{ gap: 8 }}>
              {COMMON.map((n) => <button key={n} type="button" className={`st-btn ${n === limit ? "" : "plain"}`} aria-pressed={n === limit} style={{ minHeight: 42, padding: "0 16px", ...(n === limit ? {} : { background: "#fff" }) }} onClick={() => setLimit(n)}>{n}</button>)}
              <input id="s-limit" type="number" min={5} max={20000} value={limit} style={{ width: 110 }} onChange={(e) => { const n = Math.round(Number(e.target.value)); if (n > 0) setLimit(n); }} />
            </div>
          </div>
          <div className="st-row">
            <button className="st-btn" type="button" onClick={() => input.current?.click()}>Choose a photo</button>
            {result && source && <a className="st-btn plain" style={{ background: "#fff" }} href={result.url} download={`${source.name.replace(/\.[^.]+$/, "")}-small.jpg`}>Save it</a>}
            <input ref={input} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) open(f, f.name); }} />
          </div>
        </div>
      </div>
    </div>
  );
}
