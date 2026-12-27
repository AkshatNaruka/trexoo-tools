import { NextRequest, NextResponse } from "next/server";
import { findOrders } from "@/lib/commerce";
import { sendDeliveryEmail } from "@/lib/fulfillment";
import { getProductBySlug } from "@/lib/products";

const lastSent = new Map<string, number>();
const PAUSE = 10 * 60 * 1000;

/**
 * Sends keys again, only ever to the address that bought them. The answer is the same whether or
 * not there are orders, so it cannot be used to find out who is a customer.
 */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const email = String(body.email ?? "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ error: "Please check the email address." }, { status: 400 });
  if (!process.env.DODO_PAYMENTS_API_KEY || !process.env.RESEND_API_KEY) return NextResponse.json({ error: "unavailable" }, { status: 503 });

  const now = Date.now();
  for (const [key, time] of lastSent) if (now - time > PAUSE) lastSent.delete(key);
  if (!lastSent.has(email)) {
    lastSent.set(email, now);
    try {
      for (const order of await findOrders(email)) {
        const product = getProductBySlug(order.product_slug);
        if (product) await sendDeliveryEmail({ product, licenseKey: order.license_key, email, orderId: order.payment_id });
      }
    } catch (error) {
      console.error("[resend] Could not send keys again:", error);
      lastSent.delete(email);
      return NextResponse.json({ error: "unavailable" }, { status: 503 });
    }
  }
  return NextResponse.json({ ok: true });
}
