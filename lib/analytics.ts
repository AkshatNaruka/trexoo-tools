"use client";

import { PRODUCT_SLUGS } from "./subdomains";

const WEBSITE_ID = "190ad393-ca50-4e24-99e3-c493f7a6c46e";
const ENDPOINT = "https://analytics.saasuji.com/api/send";
const INTERNAL_KEY = "trexoo_internal";
const publicPath = /^\/(?:(?!checkout$)[a-z0-9-]+|(?:alternatives|category|free|guides)\/[a-z0-9-]+)?$/;

function isAllowedHost(hostname: string): boolean {
  const host = hostname.toLowerCase();
  if (host === "mac.everytools.top") return true;
  if (host.endsWith(".everytools.top")) {
    const sub = host.slice(0, -".everytools.top".length);
    return PRODUCT_SLUGS.has(sub);
  }
  return false;
}

function isOptedOut(): boolean {
  return navigator.doNotTrack === "1" || Boolean(Reflect.get(navigator, "globalPrivacyControl"));
}

function detectInternalTag(): string | undefined {
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("qa") === "1" || params.get("internal") === "1") {
      window.sessionStorage.setItem(INTERNAL_KEY, "1");
    }
    if (window.sessionStorage.getItem(INTERNAL_KEY) === "1" || window.localStorage.getItem(INTERNAL_KEY) === "1") {
      return "internal";
    }
  } catch {
    return undefined;
  }
  return undefined;
}

function sanitizedPath(raw?: string): string | null {
  const path = (raw ?? window.location.pathname).replace(/\/$/, "") || "/";
  return publicPath.test(path) ? path : null;
}

function postUmami(payload: Record<string, unknown>): void {
  void fetch(ENDPOINT, {
    method: "POST",
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ type: "event", payload }),
  }).catch(() => {});
}

export function sendUmamiPageview(pathname: string, isFirst: boolean): void {
  if (process.env.NODE_ENV !== "production" || !pathname || !isAllowedHost(window.location.hostname)) return;
  if (isOptedOut()) return;
  const path = sanitizedPath(pathname);
  if (!path) return;
  const tag = detectInternalTag();
  let referrer = "";
  if (isFirst && document.referrer) {
    try {
      const source = new URL(document.referrer);
      if (!isAllowedHost(source.hostname) && /^https?:$/.test(source.protocol)) referrer = source.origin;
    } catch {
      referrer = "";
    }
  }
  const payload: Record<string, unknown> = {
    website: WEBSITE_ID,
    hostname: window.location.hostname,
    url: path,
    referrer,
    language: navigator.language,
    screen: `${window.screen.width}x${window.screen.height}`,
  };
  if (tag) payload.tag = tag;
  postUmami(payload);
}

export function trackDownload(slug: string, method: "zip" | "dmg" | "curl" | "sample"): void {
  if (process.env.NODE_ENV !== "production" || !isAllowedHost(window.location.hostname)) return;
  if (isOptedOut()) return;
  const path = sanitizedPath();
  if (!path) return;
  const tag = detectInternalTag();
  const payload: Record<string, unknown> = {
    website: WEBSITE_ID,
    hostname: window.location.hostname,
    url: path,
    name: "download_click",
    data: { slug, method },
    language: navigator.language,
    screen: `${window.screen.width}x${window.screen.height}`,
  };
  if (tag) payload.tag = tag;
  postUmami(payload);
}
