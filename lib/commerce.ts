import { DodoPaymentsService } from "./dodo";
import { createOrderKeys } from "./license";
import { dodoIdFor, type Product, productInPayment } from "./products";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase-server";

export type FulfillmentStatus = "pending" | "emailed" | "failed";

/** Stored in place of a key when Dodo makes and emails it. */
export const KEY_FROM_DODO = "sent-by-dodo";

export interface PersistOrderInput {
  paymentId: string;
  product: Product;
  email: string;
  licenseKey: string;
  environment: "test_mode" | "live_mode";
  metadata?: Record<string, unknown>;
}

export interface WebhookRecordInput {
  webhookId: string;
  eventType: string;
  payload: unknown;
}

/**
 * Without a database, recent webhook ids are still remembered for the life of the process so a
 * Dodo retry does not send the buyer a second email. Restarting clears this, which at worst sends
 * the same deterministic key again.
 */
const recentWebhookIds = new Set<string>();
const MAX_REMEMBERED_WEBHOOKS = 5000;

function rememberWebhook(webhookId: string): boolean {
  if (!webhookId) return false;
  if (recentWebhookIds.has(webhookId)) return true;
  recentWebhookIds.add(webhookId);
  if (recentWebhookIds.size > MAX_REMEMBERED_WEBHOOKS) {
    const oldest = recentWebhookIds.values().next().value;
    if (oldest) recentWebhookIds.delete(oldest);
  }
  return false;
}

/** True when this webhook_id was already processed (idempotent replay). */
export async function registerWebhookEvent(input: WebhookRecordInput): Promise<{
  ok: boolean;
  duplicate: boolean;
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    return { ok: true, duplicate: rememberWebhook(input.webhookId) };
  }

  const supabase = getSupabaseAdmin()!;
  const { error } = await supabase.from("webhook_events").insert({
    provider: "dodo",
    webhook_id: input.webhookId,
    event_type: input.eventType,
    payload: input.payload as object,
  });

  if (error) {
    if (error.code === "23505") {
      return { ok: true, duplicate: true };
    }
    return { ok: false, duplicate: false, error: error.message };
  }
  return { ok: true, duplicate: false };
}

/** Lets Dodo deliver the event again after something went wrong here. */
export async function forgetWebhookEvent(webhookId: string): Promise<void> {
  recentWebhookIds.delete(webhookId);
  await getSupabaseAdmin()?.from("webhook_events").delete().eq("provider", "dodo").eq("webhook_id", webhookId);
}

export interface StoredOrder {
  payment_id: string;
  product_slug: string;
  license_key: string;
}

/** Orders bought with this address, newest first. */
export async function findOrders(email: string): Promise<StoredOrder[]> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    // Without a database Dodo knows who paid, and the same order always gives the same key.
    return (await DodoPaymentsService.findPaidPayments(email)).flatMap((payment) => {
      const product = productInPayment(payment);
      const key = product && (product.keyFromDodo ? KEY_FROM_DODO : createOrderKeys(product, payment.payment_id));
      return key ? [{ payment_id: payment.payment_id, product_slug: product.slug, license_key: key }] : [];
    });
  }
  // Escaped, because ilike reads % and _ as wildcards.
  const { data, error } = await supabase
    .from("orders")
    .select("payment_id, product_slug, license_key")
    .ilike("customer_email", email.replace(/[\\%_]/g, "\\$&"))
    .order("created_at", { ascending: false })
    .limit(20);
  if (error) throw new Error(error.message);
  return data ?? [];
}

export async function persistOrder(input: PersistOrderInput): Promise<{ ok: boolean; error?: string }> {
  if (!isSupabaseConfigured()) {
    return { ok: true };
  }

  const supabase = getSupabaseAdmin()!;
  const { error } = await supabase.from("orders").upsert(
    {
      payment_id: input.paymentId,
      product_slug: input.product.slug,
      dodo_product_id: dodoIdFor(input.product) ?? input.product.dodoProductId,
      customer_email: input.email,
      license_key: input.licenseKey,
      environment: input.environment,
      fulfillment_status: "pending" as FulfillmentStatus,
      metadata: input.metadata ?? {},
    },
  { onConflict: "payment_id", ignoreDuplicates: false },
);

  if (error) {
    return { ok: false, error: error.message };
  }
  return { ok: true };
}

export async function setOrderFulfillment(
  paymentId: string,
  status: FulfillmentStatus
): Promise<void> {
  if (!isSupabaseConfigured()) return;
  const supabase = getSupabaseAdmin()!;
  await supabase.from("orders").update({ fulfillment_status: status }).eq("payment_id", paymentId);
}
