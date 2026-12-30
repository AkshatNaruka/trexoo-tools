import { NextRequest, NextResponse } from "next/server";
import { DodoPaymentsService } from "@/lib/dodo";
import { dodoIdFor, getProductBySlug } from "@/lib/products";
import { storeReadiness } from "@/lib/readiness";
import { SITE_URL } from "@/lib/site";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = String(body?.email ?? "").trim();
  const product = getProductBySlug(String(body?.slug ?? ""));

  if (!product || product.draft) return NextResponse.json({ error: "We do not sell an app with that name." }, { status: 404 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Please check your email address. Your key is sent there." }, { status: 400 });
  }

  if (product.paused) return NextResponse.json({ error: product.paused }, { status: 409 });

  const { ready, parts } = storeReadiness();
  const productId = dodoIdFor(product);
  if (!ready || !productId) {
    console.error("[checkout] Refused a sale because the shop cannot deliver. Missing:", Object.entries(parts).filter(([, ok]) => !ok).map(([name]) => name).join(", "));
    return NextResponse.json({
      error: product.accessModel === "free-pro"
        ? "Buying is paused for a moment. You have not been charged. You can use the free download until it is back."
        : "Buying is paused for a moment. You have not been charged. Please try again soon."
    }, { status: 503 });
  }

  const cents = await DodoPaymentsService.getPriceInCents(productId);
  if (cents !== Math.round(product.priceUSD * 100)) {
    return NextResponse.json({ error: "We could not confirm the advertised price. Please try again later. You have not been charged." }, { status: 503 });
  }

  const origin = process.env.NODE_ENV === "production" ? SITE_URL : req.nextUrl.origin;
  const returnUrl = `${origin}/checkout/success?slug=${product.slug}`;
  try {
    const session = await DodoPaymentsService.createCheckoutSession({ productId, slug: product.slug, email, returnUrl });
    return NextResponse.json({ checkout_url: session.checkout_url });
  } catch (error) {
    // Dodo's hosted page sells the same product and sends the same webhook, so the buyer still gets a key.
    console.error("[checkout] Could not create a session, using the hosted page instead:", error);
    const host = DodoPaymentsService.getEnvironment() === "live_mode" ? "checkout.dodopayments.com" : "test.checkout.dodopayments.com";
    const query = new URLSearchParams({ quantity: "1", email, redirect_url: returnUrl });
    return NextResponse.json({ checkout_url: `https://${host}/buy/${productId}?${query}` });
  }
}
