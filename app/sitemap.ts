import { MetadataRoute } from "next";
import { ALTERNATIVES } from "@/lib/alternatives";
import { CATEGORIES } from "@/lib/categories";
import { FREE_TOOLS } from "@/lib/free-tools";
import { GUIDES } from "@/lib/guides";
import { PRODUCTS } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "",
    "/products",
    ...PRODUCTS.filter((p) => !p.draft).map((p) => `/${p.slug}`),
    ...CATEGORIES.map((c) => `/category/${c.slug}`),
    ...ALTERNATIVES.map((a) => `/alternatives/${a.slug}`),
    "/free",
    ...FREE_TOOLS.map((t) => `/free/${t.slug}`),
    ...GUIDES.map((g) => `/guides/${g.slug}`),
    "/downloads",
    "/support",
    "/refund",
    "/privacy",
    "/terms",
    "/web"
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
