"use client";

import { usePathname } from "next/navigation";
import { PRODUCTS } from "@/lib/products";

export function MainContainer({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFullBleedPage =
    pathname === "/" ||
    pathname === "/products" ||
    pathname === "/ios" ||
    pathname.startsWith("/category/") ||
    PRODUCTS.some((p) => pathname === `/${p.slug}`);

  return (
    <main id="main-content" style={{ paddingTop: isFullBleedPage ? 0 : "72px" }}>
      {children}
    </main>
  );
}
