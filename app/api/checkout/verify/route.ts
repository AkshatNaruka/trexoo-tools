import { NextRequest, NextResponse } from "next/server";
import { DodoPaymentsService } from "@/lib/dodo";
import { createDownloadToken } from "@/lib/download-token";
import { createOrderKeys } from "@/lib/license";
import { productInPayment } from "@/lib/products";

/** The page after paying asks this for the key. Only what Dodo says was paid for counts, never the address bar. */
export async function GET(req: NextRequest) {
  const paymentId = (req.nextUrl.searchParams.get("payment_id") ?? "").trim();
  if (!/^[\w-]{6,80}$/.test(paymentId)) return NextResponse.json({ status: "unknown" }, { status: 400 });

  try {
    const payment = await DodoPaymentsService.getPayment(paymentId);
    if (!payment) return NextResponse.json({ status: "unknown" }, { status: 404 });
    if (payment.status !== "succeeded") return NextResponse.json({ status: payment.status === "failed" || payment.status === "cancelled" ? "failed" : "waiting" });

    const product = productInPayment(payment);
    if (!product) return NextResponse.json({ status: "unknown" }, { status: 404 });
    const email = maskEmail(payment.customer?.email);
    const resolvedId = payment.payment_id || paymentId;
    const downloadToken = createDownloadToken(product.slug, resolvedId) ?? undefined;
    const licenseKey = createOrderKeys(product, resolvedId);
    if (!licenseKey) {
      console.error(`[checkout] Paid order ${paymentId} (${product.slug}) has no key, because license signing does not work.`);
      return NextResponse.json({ status: "paid", slug: product.slug, email, downloadToken });
    }
    return NextResponse.json({ status: "paid", slug: product.slug, licenseKey, email, downloadToken });
  } catch (error) {
    console.error("[checkout] Could not check payment:", error);
    return NextResponse.json({ status: "waiting" }, { status: 502 });
  }
}

/** "asha@example.com" becomes "a•••@example.com": enough to recognise, not enough to copy. */
function maskEmail(email?: string): string | undefined {
  const [name, domain] = (email ?? "").split("@");
  return name && domain ? `${name[0]}•••@${domain}` : undefined;
}
