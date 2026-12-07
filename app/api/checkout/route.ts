import { NextRequest, NextResponse } from "next/server";
import { getProductBySlug } from "@/lib/products";
import { DodoPaymentsService } from "@/lib/dodo";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const slug = body.slug || body.productId || "notchly";
    const email = body.email || body.customer?.email;
    const name = body.name || body.customer?.name;
    const returnUrl = body.returnUrl;

    if (!email) {
      return NextResponse.json(
        { error: "Missing required field: email is required." },
        { status: 400 }
      );
    }

    const product = getProductBySlug(slug);
    if (!product) {
      return NextResponse.json(
        { error: `Product with slug '${slug}' was not found.` },
        { status: 404 }
      );
    }

    // Determine host return URL (respecting Coolify/Traefik forwarded headers)
    const host = req.headers.get("x-forwarded-host") || req.headers.get("host") || "mac.everytools.top";
    const protocol = req.headers.get("x-forwarded-proto") || (host.includes("localhost") ? "http" : "https");
    const resolvedReturnUrl =
      returnUrl || `${protocol}://${host}/checkout/success?slug=${product.slug}&email=${encodeURIComponent(email)}`;

    const session = await DodoPaymentsService.createCheckoutSession({
      productId: product.dodoProductId,
      slug: product.slug,
      email: String(email).trim(),
      name: name ? String(name).trim() : undefined,
      returnUrl: resolvedReturnUrl
    });

    return NextResponse.json({
      checkout_url: session.checkout_url,
      session_id: session.session_id
    });
  } catch (error: any) {
    console.error("Checkout route error:", error);
    return NextResponse.json(
      { error: error.message || "Internal server error during checkout initiation." },
      { status: 500 }
    );
  }
}
