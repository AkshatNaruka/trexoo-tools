"use client";

import dynamic from "next/dynamic";
import type { ToolCopy } from "@/lib/tool-copy";

const loading = () => <div className="st-demo" style={{ minHeight: 420 }} aria-busy="true" />;
// Only the demo on the page is downloaded. No server rendering, because they use the visitor's clock and time zone.
const DEMOS = {
  json: dynamic(() => import("./JsonDemo"), { ssr: false, loading }),
  hash: dynamic(() => import("./HashDemo"), { ssr: false, loading }),
  time: dynamic(() => import("./TimeDemo"), { ssr: false, loading }),
  subnet: dynamic(() => import("./SubnetDemo"), { ssr: false, loading }),
  diff: dynamic(() => import("./DiffDemo"), { ssr: false, loading }),
  dates: dynamic(() => import("./DatesDemo"), { ssr: false, loading }),
  margin: dynamic(() => import("./MarginDemo"), { ssr: false, loading }),
  shrink: dynamic(() => import("./ShrinkDemo"), { ssr: false, loading }),
  qr: dynamic(() => import("./QrDemo"), { ssr: false, loading })
};

export function Demo({ kind, start }: { kind: NonNullable<ToolCopy["demo"]>; start?: number }) {
  if (kind === "shrink") return <DEMOS.shrink start={start} />;
  const Kind = DEMOS[kind];
  return <Kind />;
}
