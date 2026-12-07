import { NextRequest, NextResponse } from "next/server";
import { DodoPaymentsService } from "@/lib/dodo";
import { signOfflineLicenseKey } from "@/lib/license";
import { getProductBySlug } from "@/lib/products";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const paymentId = (searchParams.get("payment_id") || "").trim();
  const requestedSlug = (searchParams.get("slug") || searchParams.get("product") || "").trim();

  if (!paymentId || paymentId.startsWith("mock_") || paymentId === "pay_demo_success") {
    return NextResponse.json({ verified: false, demo: true }, { status: 200 });
  }

  try {
    const payment = await DodoPaymentsService.getPayment(paymentId);
    if (!payment) {
      return NextResponse.json({ verified: false, error: "Payment not found" }, { status: 404 });
    }

    if (payment.status !== "succeeded") {
      return NextResponse.json(
        { verified: false, status: payment.status, error: "Payment has not succeeded yet" },
        { status: 200 }
      );
    }

    const purchasedProductId = payment.product_cart?.[0]?.product_id;
    const matchedProduct =
      (purchasedProductId ? getProductBySlug(purchasedProductId) : undefined) ||
      (payment.metadata?.slug ? getProductBySlug(payment.metadata.slug) : undefined) ||
      (requestedSlug ? getProductBySlug(requestedSlug) : undefined);

    const slug = matchedProduct?.slug || requestedSlug || "spaceex";
    const signed = signOfflineLicenseKey(slug, payment.payment_id || paymentId, "personal-1mac");

    return NextResponse.json({
      verified: true,
      slug,
      email: payment.customer?.email || null,
      licenseKey: signed.key,
      mode: signed.mode
    });
  } catch (err) {
    return NextResponse.json(
      { verified: false, error: err instanceof Error ? err.message : "Verification failed" },
      { status: 500 }
    );
  }
}
