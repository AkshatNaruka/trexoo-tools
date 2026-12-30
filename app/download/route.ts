import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get("product") || searchParams.get("app") || "notchly";
  const product = getProductBySlug(raw);

  if (!product || product.draft) return new NextResponse("Not released yet", { status: 404 });
  if (product.accessModel === "paid-only") {
    return NextResponse.redirect(`${SITE_URL}/${product.slug}#buy`, { status: 302 });
  }
  return NextResponse.redirect(product.downloadUrl, { status: 302 });
}
