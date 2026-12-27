"use client";

import { useState } from "react";
import { curlCommandFor, downloadUrlFor, unblockCommandFor } from "@/lib/downloads";
import { NOTARISED, type Product } from "@/lib/products";

/** One line to paste somewhere, with a button that copies it. */
export function CopyLine({ text, label = "Copy" }: { text: string; label?: string }) {
  const [note, setNote] = useState("");
  return (
    <div className="st-copy">
      <code>{text}</code>
      <button className="st-btn" type="button" onClick={() => navigator.clipboard.writeText(text).then(() => setNote("Copied"), () => setNote("Select and copy it"))}>{note || label}</button>
      <span className="st-hear" role="status">{note}</span>
    </div>
  );
}

/** The two ways to get an app, the easy one first. Says plainly why macOS warns. */
export function Install({ product }: { product: Product }) {
  const { name, slug, includes } = product;
  return (
    <div className="st-install">
      <div>
        <h3>The easy way</h3>
        <p className="st-soft">Open Terminal (press ⌘ and the space bar, type Terminal, press Return). Paste this line and press Return.</p>
        <CopyLine text={curlCommandFor(slug)} />
        <p className="st-small">It downloads {includes ? "the six apps" : name}, compares {includes ? "them" : "it"} with our published checksum{includes ? "s" : ""} and puts {includes ? "them" : "it"} in your Applications folder. It never asks for your password. You can <a className="st-link" href="/install.sh">read the script</a> first.</p>
      </div>
      {!includes && (
        <div>
          <h3>Or download the file</h3>
          <p className="st-soft"><a className="st-link" href={downloadUrlFor(slug)}>Download {name}</a>, open the file and drag {name} to your Applications folder.</p>
          {!NOTARISED && (
            <>
              <p className="st-soft">macOS will say that it cannot check the app, because we are not in Apple’s paid program yet. This line tells your Mac that you trust {name}:</p>
              <CopyLine text={unblockCommandFor(slug)} />
              <p className="st-small">Without Terminal: open {name} once, close the message, then open System Settings, choose Privacy &amp; Security and click Open Anyway.</p>
            </>
          )}
        </div>
      )}
    </div>
  );
}
