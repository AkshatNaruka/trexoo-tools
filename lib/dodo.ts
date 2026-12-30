import crypto from "crypto";

export interface CreateCheckoutParams {
  productId: string;
  slug: string;
  email: string;
  returnUrl: string;
}

export interface CheckoutResponse {
  checkout_url: string;
  session_id?: string;
}

export function openDodoCheckout(slugOrProductId: string) {
  const slug = slugOrProductId.startsWith('p_')
    ? slugOrProductId.replace(/^p_/, '').replace(/_(lifetime|pro)$/, '')
    : slugOrProductId;
  if (typeof window !== 'undefined') {
    window.location.href = `/checkout?product=${encodeURIComponent(slug)}`;
  }
}

export class DodoPaymentsService {
  public static getEnvironment(): "test_mode" | "live_mode" {
    return process.env.DODO_PAYMENTS_ENVIRONMENT === "live_mode" ? "live_mode" : "test_mode";
  }

  private static getBaseUrl(): string {
    // The local checkout test talks to a stand-in for Dodo. Ignored in production.
    if (process.env.NODE_ENV !== "production" && process.env.DODO_TEST_BASE_URL) return process.env.DODO_TEST_BASE_URL;
    return this.getEnvironment() === "test_mode"
      ? "https://test.dodopayments.com"
      : "https://live.dodopayments.com";
  }

  public static async createCheckoutSession(params: CreateCheckoutParams): Promise<CheckoutResponse> {
    const apiKey = process.env.DODO_PAYMENTS_API_KEY;
    if (!apiKey) throw new Error("DODO_PAYMENTS_API_KEY is not set");

    const payload = {
      product_cart: [{ product_id: params.productId, quantity: 1 }],
      customer: { email: params.email },
      return_url: params.returnUrl,
      metadata: { slug: params.slug }
    };

    const response = await fetch(`${this.getBaseUrl()}/checkouts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Dodo Payments checkout failed (${response.status}): ${errorText}`);
    }

    const data = await response.json();
    if (!data.checkout_url && !data.url) throw new Error("Dodo did not return a checkout address");
    return {
      checkout_url: data.checkout_url || data.url,
      session_id: data.session_id || data.id
    };
  }

  public static async getPayment(paymentId: string): Promise<{
    payment_id: string;
    status: string;
    customer?: { email?: string; name?: string };
    product_cart?: Array<{ product_id?: string; quantity?: number }>;
    metadata?: Record<string, string>;
  } | null> {
    const apiKey = process.env.DODO_PAYMENTS_API_KEY;
    if (!apiKey || !paymentId) return null;
    const response = await fetch(`${this.getBaseUrl()}/payments/${encodeURIComponent(paymentId)}`, {
      method: "GET",
      headers: {
        "Authorization": `Bearer ${apiKey}`
      },
      cache: "no-store"
    });
    if (!response.ok) return null;
    return response.json();
  }

  /** Payments that went through for this address and were not refunded, newest first. */
  public static async findPaidPayments(email: string) {
    const list = async (path: string): Promise<any[]> => {
      const response = await fetch(`${this.getBaseUrl()}${path}`, { headers: { Authorization: `Bearer ${process.env.DODO_PAYMENTS_API_KEY}` }, cache: "no-store" });
      if (!response.ok) throw new Error(`Dodo answered ${response.status} to ${path.split("?")[0]}`);
      return (await response.json()).items ?? [];
    };
    const customers = (await list(`/customers?page_size=20&email=${encodeURIComponent(email)}`)).filter((c) => String(c.email).toLowerCase() === email);
    const payments = (await Promise.all(customers.map((c) => list(`/payments?page_size=50&status=succeeded&customer_id=${encodeURIComponent(c.customer_id)}`)))).flat();
    // The list has no products in it, so each payment is opened.
    const open = await Promise.all(payments.filter((p) => p.refund_status !== "full").slice(0, 20).map((p) => this.getPayment(p.payment_id)));
    return open.filter((p) => p?.status === "succeeded").map((p) => p!);
  }

  /** The price Dodo will charge, or null when the product is missing, archived or not in dollars. */
  public static async getPriceInCents(productId: string): Promise<number | null> {
    const response = await fetch(`${this.getBaseUrl()}/products/${encodeURIComponent(productId)}`, {
      headers: { Authorization: `Bearer ${process.env.DODO_PAYMENTS_API_KEY}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000)
    }).catch(() => null);
    if (!response?.ok) return null;
    const data = await response.json().catch(() => null);
    if (!data || data.is_archived || data.archived || data.is_recurring) return null;
    const { price } = data;
    return price?.type === "one_time_price" && price.currency === "USD" ? price.price : null;
  }

  /**
   * Verify a Dodo webhook using the Standard Webhooks spec (what Dodo actually
   * sends): signed content is `${webhook-id}.${webhook-timestamp}.${body}`,
   * signed with HMAC-SHA256 and the base64-decoded `whsec_...` secret, and the
   * `webhook-signature` header carries one or more `v1,<base64>` entries.
   *
   * Messages older than five minutes are refused, so a copied one cannot be replayed later.
   */
  public static verifyWebhookSignature(
    payload: string,
    signatureHeader: string | null,
    webhookSecret: string,
    messageId?: string | null,
    timestamp?: string | null
  ): boolean {
    if (!signatureHeader || !webhookSecret) return false;

    const safeEqual = (a: string, b: string): boolean => {
      const bufA = Buffer.from(a);
      const bufB = Buffer.from(b);
      return bufA.length === bufB.length && crypto.timingSafeEqual(bufA, bufB);
    };

    try {
      const keyB64 = webhookSecret.startsWith("whsec_")
        ? webhookSecret.slice("whsec_".length)
        : webhookSecret;
      const key = Buffer.from(keyB64, "base64");

      const age = Math.abs(Date.now() / 1000 - Number(timestamp));
      if (messageId && timestamp && age <= 300 && key.length > 0) {
        const signedContent = `${messageId}.${timestamp}.${payload}`;
        const expected = crypto.createHmac("sha256", key).update(signedContent).digest("base64");
        const candidates = signatureHeader
          .split(" ")
          .map((part) => part.trim())
          .map((part) => (part.includes(",") ? part.slice(part.indexOf(",") + 1) : part))
          .filter(Boolean);
        return candidates.some((candidate) => safeEqual(candidate, expected));
      }
      return false;
    } catch {
      return false;
    }
  }
}
