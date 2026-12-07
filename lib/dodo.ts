import crypto from "crypto";

export interface CreateCheckoutParams {
  productId: string;
  slug?: string;
  email: string;
  name?: string;
  returnUrl?: string;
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
  private static getEnvironment(): "test_mode" | "live_mode" {
    return (process.env.DODO_PAYMENTS_ENVIRONMENT as "test_mode" | "live_mode") || "test_mode";
  }

  private static getBaseUrl(): string {
    return this.getEnvironment() === "test_mode"
      ? "https://test.dodopayments.com"
      : "https://live.dodopayments.com";
  }

  public static async createCheckoutSession(params: CreateCheckoutParams): Promise<CheckoutResponse> {
    const apiKey = process.env.DODO_PAYMENTS_API_KEY;
    const defaultReturnUrl = process.env.DODO_PAYMENTS_RETURN_URL || "http://localhost:3000/checkout/success";
    const returnUrl = params.returnUrl || defaultReturnUrl;

    if (!apiKey) {
      // In development / demo mode when key is not yet added, generate a mock redirect to success page
      console.warn("DODO_PAYMENTS_API_KEY is not set. Using test checkout redirect.");
      const mockLicenseKey = `TREXOO-${params.productId.toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      const delimiter = returnUrl.includes("?") ? "&" : "?";
      const mockUrl = `${returnUrl}${delimiter}status=succeeded&payment_id=mock_pay_${Date.now()}&email=${encodeURIComponent(params.email)}&license_key=${mockLicenseKey}&product_id=${params.productId}`;
      return {
        checkout_url: mockUrl,
        session_id: `mock_sess_${Date.now()}`
      };
    }

    const payload = {
      product_cart: [
        {
          product_id: params.productId,
          quantity: 1
        }
      ],
      customer: {
        email: params.email,
        name: params.name || "Trexoo Customer"
      },
      return_url: returnUrl,
      metadata: params.slug ? { slug: params.slug } : undefined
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

  /**
   * Verify a Dodo webhook using the Standard Webhooks spec (what Dodo actually
   * sends): signed content is `${webhook-id}.${webhook-timestamp}.${body}`,
   * signed with HMAC-SHA256 and the base64-decoded `whsec_...` secret, and the
   * `webhook-signature` header carries one or more `v1,<base64>` entries.
   *
   * A legacy hex-over-body check is kept as a fallback so older integrations and
   * hand-signed local tests keep working.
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

      if (messageId && timestamp && key.length > 0) {
        const signedContent = `${messageId}.${timestamp}.${payload}`;
        const expected = crypto.createHmac("sha256", key).update(signedContent).digest("base64");
        const candidates = signatureHeader
          .split(" ")
          .map((part) => part.trim())
          .map((part) => (part.includes(",") ? part.slice(part.indexOf(",") + 1) : part))
          .filter(Boolean);
        if (candidates.some((candidate) => safeEqual(candidate, expected))) return true;
      }

      const legacyHex = crypto.createHmac("sha256", webhookSecret).update(payload).digest("hex");
      return safeEqual(legacyHex, signatureHeader);
    } catch {
      return false;
    }
  }
}
