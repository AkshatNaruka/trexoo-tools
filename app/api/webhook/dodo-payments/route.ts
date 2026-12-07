import { NextRequest, NextResponse } from "next/server";
import { DodoPaymentsService } from "@/lib/dodo";
import { signOfflineLicenseKey } from "@/lib/license";

export async function POST(req: NextRequest) {
  const secret = process.env.DODO_PAYMENTS_WEBHOOK_KEY;
  const signature = req.headers.get("dodo-signature") || req.headers.get("x-dodo-signature");

  const rawBody = await req.text();

  if (secret) {
    const isValid = DodoPaymentsService.verifyWebhookSignature(rawBody, signature, secret);
    if (!isValid) {
      console.warn("Invalid Dodo webhook signature received");
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }
  }

  try {
    const event = JSON.parse(rawBody);
    const eventType = event.type || event.event;

    if (eventType === "payment.succeeded" || eventType === "order.completed") {
      const data = event.data || event;
      const email = data.customer?.email;
      const paymentId = data.payment_id || data.id;
      const productSlug = data.metadata?.slug || data.product_slug || "spaceex";
      const signed = signOfflineLicenseKey(productSlug, String(paymentId || Date.now()), "personal-1mac");
      const licenseKey = data.license_key || signed.key;

      console.log(`[Dodo Webhook] Payment ${paymentId} (${productSlug}) -> issued ${signed.mode} license for ${email}`);
      // Here license is recorded / fulfillment email sent
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("Failed to parse Dodo webhook payload:", err);
    return NextResponse.json({ error: "Malformed payload" }, { status: 400 });
  }
}
