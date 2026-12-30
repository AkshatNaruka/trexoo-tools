"use client";

import { useState, type ReactNode } from "react";
import { trackDownload } from "@/lib/analytics";
import { curlCommandFor, downloadUrlFor, unblockHelpFor } from "@/lib/downloads";
import { NOTARISED, type Product } from "@/lib/products";

/** Link that logs a non-PII aggregate download click in Umami without delaying navigation. */
export function DownloadLink({
  href,
  slug,
  method,
  className = "st-link",
  children,
}: {
  href: string;
  slug: string;
  method: "zip" | "dmg" | "curl" | "sample";
  className?: string;
  children: ReactNode;
}) {
  return (
    <a className={className} href={href} onClick={() => trackDownload(slug, method)}>
      {children}
    </a>
  );
}

/** One line to paste somewhere, with a button that copies it. */
export function CopyLine({ text, label = "Copy", trackSlug }: { text: string; label?: string; trackSlug?: string }) {
  const [note, setNote] = useState("");
  return (
    <div className="st-copy">
      <code>{text}</code>
      <button
        className="st-btn"
        type="button"
        onClick={() => {
          if (trackSlug) trackDownload(trackSlug, "curl");
          navigator.clipboard.writeText(text).then(() => setNote("Copied"), () => setNote("Select and copy it"));
        }}
      >
        {note || label}
      </button>
      <span className="st-hear" role="status">{note}</span>
    </div>
  );
}

/** The two ways to get an app, the easy one first. Says plainly why macOS warns. */
export function Install({ product }: { product: Product }) {
  const { name, slug, includes } = product;
  const href = downloadUrlFor(slug);
  const method: "dmg" | "zip" = href.toLowerCase().endsWith(".dmg") ? "dmg" : "zip";
  return (
    <div className="st-install">
      <div>
        <h3>The easy way</h3>
        <p className="st-soft">Open Terminal (press ⌘ and the space bar, type Terminal, press Return). Paste this line and press Return.</p>
        <CopyLine text={curlCommandFor(slug)} trackSlug={slug} />
        <p className="st-small">It downloads {includes ? "the six apps" : name}, compares {includes ? "them" : "it"} with our published checksum{includes ? "s" : ""} and puts {includes ? "them" : "it"} in your Applications folder. It never asks for your password. You can <a className="st-link" href="/install.sh">read the script</a> first.</p>
      </div>
      {!includes && (
        <div>
          <h3>Or download the file</h3>
          <p className="st-soft"><DownloadLink href={href} slug={slug} method={method}>Download {name}</DownloadLink>, open the file and drag {name} to your Applications folder.</p>
          {!NOTARISED && (
            <p className="st-soft">macOS will say that it cannot check the app, because we are not in Apple’s paid program yet. {unblockHelpFor(slug)}</p>
          )}
        </div>
      )}
    </div>
  );
}
