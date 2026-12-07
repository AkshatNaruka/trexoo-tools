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

  public static verifyWebhookSignature(payload: string, signatureHeader: string | null, webhookSecret: string): boolean {
    if (!signatureHeader || !webhookSecret) return false;
    try {
      const hmac = crypto.createHmac("sha256", webhookSecret);
      const computed = hmac.update(payload).digest("hex");
      return crypto.timingSafeEqual(Buffer.from(computed), Buffer.from(signatureHeader));
    } catch {
      return false;
    }
  }
}
