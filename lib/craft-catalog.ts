import { formatUSD, getProductBySlug } from "@/lib/products";

export function craftProductPrice(slug: string): string {
  const p = getProductBySlug(slug);
  return p ? formatUSD(p.priceUSD) : "";
}

export function craftSiblingLinks(
  slugs: string[]
): { name: string; slug: string; price: string }[] {
  return slugs.flatMap((slug) => {
    const p = getProductBySlug(slug);
    if (!p) return [];
    return [{ name: p.name, slug, price: formatUSD(p.priceUSD) }];
  });
}