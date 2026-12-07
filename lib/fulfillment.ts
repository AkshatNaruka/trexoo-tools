import type { Product } from "./products";
import { curlCommandFor, downloadUrlFor, zipUrlFor } from "./downloads";

/**
 * Purchase fulfilment: composes and sends the delivery email that carries the
 * license key, the DMG/ZIP download link and the one-line installer command.
 *
 * Uses Resend over plain fetch (no dependency). When RESEND_API_KEY is absent
 * the message is logged instead of sent, so local/dev and pre-launch builds
 * never fail a paid order.
 */

export interface DeliveryPayload {
  product: Product;
  licenseKey: string;
  email: string;
  orderId: string;
}

export interface DeliveryResult {
  delivered: boolean;
  transport: "resend" | "logged";
  reason?: string;
}

const FROM_ADDRESS = process.env.FULFILLMENT_FROM || "Trexoo <licenses@everytools.top>";
const REPLY_TO = process.env.FULFILLMENT_REPLY_TO || "narukaakshat@gmail.com";
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://mac.everytools.top";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function buildDeliveryEmail(payload: DeliveryPayload): {
  subject: string;
  html: string;
  text: string;
} {
  const { product, licenseKey, email } = payload;
  const dmgOrZip = downloadUrlFor(product.slug);
  const extension = dmgOrZip.endsWith(".dmg") ? "DMG" : "ZIP";
  const installCommand = curlCommandFor(product.slug);
  const libraryUrl = `${SITE_URL}/checkout/success?slug=${encodeURIComponent(product.slug)}&email=${encodeURIComponent(email)}`;

  const subject = `Your ${product.name} license and download`;

  const text = [
    `Thanks for buying ${product.name}.`,
    ``,
    `License key:`,
    licenseKey,
    ``,
    `Download (${extension}):`,
    dmgOrZip,
    ``,
    `Scriptable install (installs to /Applications):`,
    installCommand,
    ``,
    `ZIP build if you prefer a manual copy:`,
    zipUrlFor(product.slug),
    ``,
    `No activation required: drag ${product.name} to Applications and it runs fully. The key is your receipt, not a lock. If you want the app to show your copy as licensed, paste it in the License tab; it is checked offline and never expires.`,
    ``,
    `The key covers every personal Mac you own.`,
    ``,
    `Re-download any time: ${libraryUrl}`,
    ``,
    `Questions: just reply to this email.`,
    ``,
    `Trexoo`,
    SITE_URL,
    ``,
    `Order reference: ${payload.orderId}`
  ].join("\n");

  const html = `<!doctype html>
<html><body style="margin:0;padding:0;background:#0b0b0c;color:#f2f2f3;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
  <div style="max-width:560px;margin:0 auto;padding:40px 24px">
    <p style="font-size:13px;letter-spacing:.08em;text-transform:uppercase;color:#8a8a90;margin:0 0 18px">Trexoo · Purchase confirmed</p>
    <h1 style="font-size:26px;line-height:1.25;margin:0 0 10px;font-weight:600">Your ${escapeHtml(product.name)} license</h1>
    <p style="color:#a8a8ae;margin:0 0 28px;font-size:15px;line-height:1.6">Thanks for buying. Everything you need is below.</p>

    <p style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#8a8a90;margin:0 0 8px">License key</p>
    <div style="background:#17171a;border:1px solid #26262b;border-radius:10px;padding:16px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;word-break:break-all;color:#ffffff;margin:0 0 28px">${escapeHtml(licenseKey)}</div>

    <p style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#8a8a90;margin:0 0 8px">Download · ${extension}</p>
    <p style="margin:0 0 28px"><a href="${escapeHtml(dmgOrZip)}" style="display:inline-block;background:#ffffff;color:#0b0b0c;text-decoration:none;font-weight:600;font-size:14px;padding:12px 20px;border-radius:8px">Download ${escapeHtml(product.name)}.${extension.toLowerCase()}</a></p>

    <p style="font-size:12px;letter-spacing:.08em;text-transform:uppercase;color:#8a8a90;margin:0 0 8px">Or install from Terminal</p>
    <div style="background:#17171a;border:1px solid #26262b;border-radius:10px;padding:16px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;word-break:break-all;color:#ffffff;margin:0 0 28px">${escapeHtml(installCommand)}</div>

    <p style="color:#a8a8ae;font-size:14px;line-height:1.7;margin:0 0 16px">No activation required. Drag ${escapeHtml(product.name)} to Applications and it runs fully. The key is your receipt, not a lock.</p>
    <p style="color:#a8a8ae;font-size:14px;line-height:1.7;margin:0 0 16px">Want the app to show your copy as licensed? Paste the key in the License tab. Offline check, never expires, covers every personal Mac you own.</p>
    <p style="color:#a8a8ae;font-size:14px;line-height:1.7;margin:0 0 28px"><a href="${escapeHtml(libraryUrl)}" style="color:#ffffff">Re-download any time</a> · <a href="${escapeHtml(zipUrlFor(product.slug))}" style="color:#ffffff">ZIP build</a></p>

    <p style="color:#6f6f76;font-size:12px;line-height:1.6;margin:0">Order ${escapeHtml(payload.orderId)} · Reply to this email for support.</p>
  </div>
</body></html>`;

  return { subject, html, text };
}

export async function sendDeliveryEmail(payload: DeliveryPayload): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const message = buildDeliveryEmail(payload);

  if (!apiKey) {
    console.log(
      `[fulfillment] No RESEND_API_KEY. Delivery email for ${payload.email} (${payload.product.slug}) not sent.\n` +
        `[fulfillment] License: ${payload.licenseKey}\n[fulfillment] Download: ${downloadUrlFor(payload.product.slug)}`
    );
    return { delivered: false, transport: "logged", reason: "RESEND_API_KEY not configured" };
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        from: FROM_ADDRESS,
        to: [payload.email],
        reply_to: REPLY_TO,
        subject: message.subject,
        html: message.html,
        text: message.text
      })
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error(`[fulfillment] Resend rejected delivery (${res.status}): ${detail}`);
      return { delivered: false, transport: "resend", reason: `resend ${res.status}` };
    }

    console.log(`[fulfillment] Delivered ${payload.product.slug} to ${payload.email} (order ${payload.orderId})`);
    return { delivered: true, transport: "resend" };
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    console.error(`[fulfillment] Delivery failed: ${reason}`);
    return { delivered: false, transport: "resend", reason };
  }
}
