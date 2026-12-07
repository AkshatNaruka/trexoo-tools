import { NextRequest, NextResponse } from "next/server";
import { DodoPaymentsService } from "@/lib/dodo";
import { signOfflineLicenseKey } from "@/lib/license";
import { sendDeliveryEmail } from "@/lib/fulfillment";
import { PRODUCTS, getProductBySlug } from "@/lib/products";

function resolveProduct(data: any) {
  const slug = data?.metadata?.slug || data?.product_slug;
  if (slug) {
    const bySlug = getProductBySlug(String(slug));
    if (bySlug) return bySlug;
  }
  const cart = Array.isArray(data?.product_cart) ? data.product_cart : [];
  const ids: string[] = cart.map((item: any) => item?.product_id).filter(Boolean);
  if (data?.product_id) ids.push(String(data.product_id));
  for (const id of ids) {
    const match = PRODUCTS.find((p) => p.dodoProductId === id);
    if (match) return match;
  }
  return undefined;
}

export async function POST(req: NextRequest) {
  const secret = process.env.DODO_PAYMENTS_WEBHOOK_KEY;
  const signature =
    req.headers.get("webhook-signature") ||
    req.headers.get("dodo-signature") ||
    req.headers.get("x-dodo-signature");
  const messageId = req.headers.get("webhook-id");
  const timestamp = req.headers.get("webhook-timestamp");

  const rawBody = await req.text();

  if (secret) {
    const isValid = DodoPaymentsService.verifyWebhookSignature(
      rawBody,
      signature,
      secret,
      messageId,
      timestamp
    );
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
      const paymentId = String(data.payment_id || data.id || Date.now());
      const product = resolveProduct(data);

      if (!product) {
        console.warn(`[Dodo Webhook] Payment ${paymentId}: could not map payload to a product.`);
        return NextResponse.json({ received: true, fulfilled: false, reason: "unknown_product" });
      }

      const signed = signOfflineLicenseKey(product.slug, paymentId, "personal-1mac");
      const licenseKey = data.license_key || signed.key;

      if (!email) {
        console.warn(`[Dodo Webhook] Payment ${paymentId} (${product.slug}) has no customer email.`);
        return NextResponse.json({ received: true, fulfilled: false, reason: "missing_email" });
      }

      const delivery = await sendDeliveryEmail({
        product,
        licenseKey,
        email: String(email),
        orderId: paymentId
      });

      return NextResponse.json({ received: true, fulfilled: delivery.delivered, transport: delivery.transport });
    }

    return NextResponse.json({ received: true });
  } catch (err: any) {
    console.error("Failed to parse Dodo webhook payload:", err);
    return NextResponse.json({ error: "Malformed payload" }, { status: 400 });
  }
}
