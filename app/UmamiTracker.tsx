"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const hosts = ["mac.everytools.top"];
const publicPath = /^\/(?:(?!checkout$)[a-z0-9-]+|(?:alternatives|category|free|guides)\/[a-z0-9-]+)?$/;

export default function UmamiTracker() {
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !pathname || !hosts.includes(location.hostname)) return;
    if (navigator.doNotTrack === "1" || Reflect.get(navigator, "globalPrivacyControl")) return;
    const path = pathname.replace(/\/$/, "") || "/";
    if (!publicPath.test(path)) return;
    let referrer = "";
    if (first.current && document.referrer) {
      const source = new URL(document.referrer);
      if (!hosts.includes(source.hostname) && /^https?:$/.test(source.protocol)) referrer = source.origin;
    }
    first.current = false;
    void fetch("https://analytics.saasuji.com/api/send", {
      method: "POST",
      credentials: "omit",
      referrerPolicy: "no-referrer",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "event",
        payload: {
          website: "190ad393-ca50-4e24-99e3-c493f7a6c46e",
          hostname: location.hostname,
          url: path,
          referrer,
          language: navigator.language,
          screen: window.screen.width + "x" + window.screen.height,
        },
      }),
    }).catch(() => {});
  }, [pathname]);

  return null;
}
