import { NextRequest, NextResponse } from "next/server";
import { forgetWebhookEvent, KEY_FROM_DODO, persistOrder, registerWebhookEvent, setOrderFulfillment } from "@/lib/commerce";
import { DodoPaymentsService } from "@/lib/dodo";
import { sendDeliveryEmail } from "@/lib/fulfillment";
import { createOrderKeys } from "@/lib/license";
import { productInPayment } from "@/lib/products";

/**
 * Dodo calls this after every payment. It makes the key, stores the order and sends the email.
 * Any answer other than 2xx makes Dodo try again later, so failures here never lose an order.
 */
export async function POST(req: NextRequest) {
  const secret = process.env.DODO_PAYMENTS_WEBHOOK_KEY;
  if (!secret) {
    console.error("[webhook] DODO_PAYMENTS_WEBHOOK_KEY is not set. Refusing every event.");
    return NextResponse.json({ error: "Not configured" }, { status: 503 });
  }

  const rawBody = await req.text();
  const webhookId = req.headers.get("webhook-id") ?? "";
  if (!DodoPaymentsService.verifyWebhookSignature(rawBody, req.headers.get("webhook-signature"), secret, webhookId, req.headers.get("webhook-timestamp"))) {
    return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  let event: any;
  try {
    event = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ error: "Malformed payload" }, { status: 400 });
  }
  if (event.type !== "payment.succeeded") return NextResponse.json({ received: true });

  const data = event.data ?? {};
  const paymentId = String(data.payment_id ?? "");
  const email = String(data.customer?.email ?? "");
  const product = productInPayment(data);
  if (!product) {
    // The same Dodo account may sell other things.
    console.warn(`[webhook] Payment ${paymentId} is not for one of these apps.`);
    return NextResponse.json({ received: true, fulfilled: false, reason: "unknown_product" });
  }
  if (!paymentId || !email) {
    console.error(`[webhook] Payment ${paymentId || "without id"} (${product.slug}) has no buyer email.`);
    return NextResponse.json({ error: "Missing payment id or email" }, { status: 422 });
  }

  const licenseKey = product.keyFromDodo ? KEY_FROM_DODO : createOrderKeys(product, paymentId);
  if (!licenseKey) {
    console.error(`[webhook] Payment ${paymentId} (${product.slug}) is waiting: license signing does not work.`);
    return NextResponse.json({ error: "License signing is not configured" }, { status: 500 });
  }

  const registered = await registerWebhookEvent({ webhookId, eventType: event.type, payload: event });
  if (!registered.ok) {
    console.error("[webhook] Could not record the event:", registered.error);
    return NextResponse.json({ error: "Persistence error" }, { status: 500 });
  }
  if (registered.duplicate) return NextResponse.json({ received: true, duplicate: true });

  const stored = await persistOrder({
    paymentId,
    product,
    email,
    licenseKey,
    environment: DodoPaymentsService.getEnvironment(),
    metadata: { event_type: event.type, webhook_id: webhookId }
  });
  if (!stored.ok) {
    console.error("[webhook] Could not store the order:", stored.error);
    await forgetWebhookEvent(webhookId);
    return NextResponse.json({ error: "Order persistence failed" }, { status: 500 });
  }

  const delivery = await sendDeliveryEmail({ product, licenseKey, email, orderId: paymentId });
  await setOrderFulfillment(paymentId, delivery.delivered ? "emailed" : "failed");
  if (!delivery.delivered) {
    await forgetWebhookEvent(webhookId);
    return NextResponse.json({ error: "The key could not be emailed", reason: delivery.reason }, { status: 500 });
  }
  return NextResponse.json({ received: true, fulfilled: true });
}
