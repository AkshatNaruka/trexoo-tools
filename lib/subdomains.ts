import { PRODUCTS } from "./products";

export const PRODUCT_SLUGS = new Set(PRODUCTS.map((p) => p.slug));

export function getSubdomainHost(slug: string): string {
  const isProd = process.env.NODE_ENV === "production";
  const baseDomain = process.env.NEXT_PUBLIC_BASE_DOMAIN || (isProd ? "mac.everytools.top" : "localhost:3000");
  
  if (baseDomain.includes("localhost")) {
    return `${slug}.localhost:3000`;
  }
  return `${slug}.${baseDomain}`;
}

export function getSubdomainUrl(slug: string): string {
  const isProd = process.env.NODE_ENV === "production";
  const protocol = isProd ? "https" : "http";
  const host = getSubdomainHost(slug);
  return `${protocol}://${host}`;
}

export function extractSubdomain(host: string | null): string | null {
  if (!host) return null;

  // Remove port if present
  const hostname = host.split(":")[0].toLowerCase();

  // Localhost case: e.g. notchly.localhost or notchly.localhost:3000
  if (hostname.includes("localhost")) {
    const parts = hostname.split(".");
    if (parts.length > 1 && parts[0] !== "www" && parts[0] !== "localhost") {
      const candidate = parts[0];
      if (PRODUCT_SLUGS.has(candidate)) {
        return candidate;
      }
    }
    return null;
  }

  // Production domain case: e.g. notchly.trexoo.ai or notchly.trexoo.com
  const parts = hostname.split(".");
  // Standard domain has at least 3 parts for subdomain: [subdomain, domain, tld]
  if (parts.length >= 3) {
    const candidate = parts[0];
    if (candidate !== "www" && PRODUCT_SLUGS.has(candidate)) {
      return candidate;
    }
  }

  return null;
}
