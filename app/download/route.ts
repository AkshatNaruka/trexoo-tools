import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/products";
import { DOWNLOADS, RELEASE_LATEST, assetUrl } from "@/lib/downloads";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const raw = searchParams.get("product") || searchParams.get("app") || "notchly";
  const product = getProductBySlug(raw);

  if (product?.draft) return new NextResponse("Not released yet", { status: 404 });
  if (product) {
    return NextResponse.redirect(product.downloadUrl);
  }

  const tool = DOWNLOADS[raw.toLowerCase()];
  if (tool) {
    return NextResponse.redirect(assetUrl((tool.dmg ?? tool.zip).file));
  }

  return NextResponse.redirect(RELEASE_LATEST);
}
