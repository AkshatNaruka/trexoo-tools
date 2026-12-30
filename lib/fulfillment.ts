import { KEY_FROM_DODO } from "./commerce";
import { createDownloadToken } from "./download-token";
import { curlCommandFor, downloadUrlFor, unblockHelpFor } from "./downloads";
import { keysOf, NOTARISED, type Product } from "./products";
import { SITE_URL, SUPPORT_EMAIL } from "./site";

/** Sends the email with the key and the download. Uses Resend over plain fetch. */
export interface DeliveryPayload {
  product: Product;
  licenseKey: string;
  email: string;
  orderId: string;
  downloadToken?: string;
}

export interface DeliveryResult {
  delivered: boolean;
  reason?: string;
}

const FROM_ADDRESS = process.env.FULFILLMENT_FROM || "Trexoo <licenses@everytools.top>";
const REPLY_TO = process.env.FULFILLMENT_REPLY_TO || SUPPORT_EMAIL;

function escapeHtml(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

export function buildDeliveryEmail({ product, licenseKey, orderId, downloadToken }: DeliveryPayload): { subject: string; html: string; text: string } {
  const { name, includes } = product;
  const keys = licenseKey === KEY_FROM_DODO ? [] : keysOf(product, licenseKey);
  const hasKey = keys.length > 0;
  const support = `${SITE_URL}/support?app=${product.slug}#lost-key`;
  const isPaidOnly = product.accessModel === "paid-only";
  const token = isPaidOnly ? (downloadToken ?? createDownloadToken(product.slug, orderId) ?? undefined) : undefined;
  const command = isPaidOnly && token
    ? `curl -fsSL "${SITE_URL}/api/install?token=${encodeURIComponent(token)}" | bash`
    : curlCommandFor(product.slug);
  const [it, app] = includes ? ["them", "the apps"] : ["it", name];

  const intro = !hasKey
    ? `Thank you for buying ${name}. Your key comes in a separate email from Dodo Payments, who handled the payment.`
    : includes ? `Thank you for buying the ${name}. Here are your keys, one for each app.` : `Thank you for buying ${name}. Here is your key.`;
  const steps = [
    `If you do not have ${app} yet, open Terminal, paste the line below and press Return. It puts ${it} in your Applications folder.`,
    product.slug === "notchly"
      ? "Open Notchly, open Settings, click Enter Key under Account, and paste your key."
      : product.copy ? `Open the ${includes ? "app's" : name} menu, choose License and paste the key.` : `Paste the key when ${name} asks for it.`
  ];
  const unblock = NOTARISED || includes ? "" : `If you download it in a browser, macOS says it cannot check the app, because we are not in Apple's paid program yet. ${unblockHelpFor(product.slug)}`;
  const downloads = (includes ? keys.map((k) => k.app) : [product]).map((p) => {
    if (isPaidOnly && token) {
      const qs = includes
        ? `token=${encodeURIComponent(token)}&app=${encodeURIComponent(p.slug)}`
        : `token=${encodeURIComponent(token)}`;
      return { name: p.name, url: `${SITE_URL}/api/download?${qs}` };
    }
    return { name: p.name, url: downloadUrlFor(p.slug) };
  });
  const linkExpiryNote = isPaidOnly && token
    ? `Your personal download links stay active for 7 days. Need a fresh link later? Visit ${support}.`
    : "";
  const keep = `${keys.length > 1 ? "The keys do not expire and work" : "The key does not expire and works"} on every Mac you own. Keep this email.`;
  const help = "If something does not work, reply to this email and we will put it right.";

  const text = [
    intro,
    ...keys.flatMap(({ app, key }) => (includes ? ["", app.name, key] : ["", key])),
    "",
    ...steps.map((step, i) => `${i + 1}. ${step}`),
    "",
    command,
    "",
    ...downloads.map((d) => `${includes ? `Download ${d.name}` : "Download"}: ${d.url}`),
    ...(linkExpiryNote ? ["", linkExpiryNote] : []),
    ...(unblock ? ["", unblock] : []),
    "",
    hasKey ? `${keep} If you lose it, we can send it again: ${support}` : `If the key has not arrived after ten minutes, reply to this email.`,
    "",
    help,
    "",
    "Trexoo",
    `Order ${orderId}`
  ].join("\n");

  const p = (content: string) => `<p style="margin:0 0 20px;font-size:16px;line-height:1.55;color:#1d1d1f">${content}</p>`;
  const code = (content: string) => `<p style="margin:0 0 24px;padding:16px;background:#f5f5f7;border-radius:10px;font-family:ui-monospace,Menlo,monospace;font-size:14px;line-height:1.5;word-break:break-all;color:#1d1d1f">${escapeHtml(content)}</p>`;
  const link = (url: string, words: string) => `<a href="${escapeHtml(url)}" style="color:#1d1d1f">${escapeHtml(words)}</a>`;
  const html = `<!doctype html>
<html lang="en"><body style="margin:0;background:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif">
<div style="max-width:540px;margin:0 auto;padding:40px 24px">
${p(escapeHtml(intro))}
${keys.map(({ app, key }) => (includes ? `<p style="margin:0 0 8px;font-size:16px;font-weight:600;color:#1d1d1f">${escapeHtml(app.name)}</p>` : "") + code(key)).join("\n")}
<ol style="margin:0 0 16px;padding-left:22px;font-size:16px;line-height:1.55;color:#1d1d1f">${steps.map((step) => `<li style="margin:0 0 8px">${escapeHtml(step)}</li>`).join("")}</ol>
${code(command)}
${includes
    ? p(`Or download them one by one: ${downloads.map((d) => link(d.url, d.name)).join(", ")}.`)
    : `<p style="margin:0 0 28px"><a href="${escapeHtml(downloads[0].url)}" style="display:inline-block;padding:12px 20px;border-radius:10px;background:${product.copy?.accent ?? "#1d1d1f"};color:#ffffff;font-size:16px;font-weight:600;text-decoration:none">Download ${escapeHtml(name)}</a></p>`}
${linkExpiryNote ? p(escapeHtml(linkExpiryNote)) : ""}
${unblock ? p(escapeHtml(unblock)) : ""}
${p(hasKey ? `${keep} If you lose it, ${link(support, "we can send it again")}.` : "If the key has not arrived after ten minutes, reply to this email.")}
${p(help)}
<p style="margin:0;font-size:13px;color:#6e6e73">Trexoo. Order ${escapeHtml(orderId)}</p>
</div></body></html>`;

  return { subject: hasKey ? `Your ${name} ${includes ? "keys" : "key"}` : `Your ${name} download`, html, text };
}

export async function sendDeliveryEmail(payload: DeliveryPayload): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const { subject, html, text } = buildDeliveryEmail(payload);
  if (!apiKey) {
    console.error(`[fulfillment] RESEND_API_KEY is not set. Order ${payload.orderId} was not emailed.`);
    return { delivered: false, reason: "RESEND_API_KEY not configured" };
  }

  // The local checkout test reads the email from a stand-in. Ignored in production.
  const api = (process.env.NODE_ENV !== "production" && process.env.RESEND_TEST_BASE_URL) || "https://api.resend.com";
  try {
    const res = await fetch(`${api}/emails`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ from: FROM_ADDRESS, to: [payload.email], reply_to: REPLY_TO, subject, html, text })
    });
    if (!res.ok) {
      console.error(`[fulfillment] Resend refused order ${payload.orderId} (${res.status}): ${await res.text()}`);
      return { delivered: false, reason: `resend ${res.status}` };
    }
    return { delivered: true };
  } catch (error) {
    const reason = error instanceof Error ? error.message : "unknown error";
    console.error(`[fulfillment] Order ${payload.orderId} was not emailed: ${reason}`);
    return { delivered: false, reason };
  }
}
