import { createLicenseKey } from "./license";
import { dodoIdFor, PRODUCTS } from "./products";
import { isSupabaseConfigured } from "./supabase-server";

export interface Readiness {
  /** Can take money and deliver what was paid for. */
  ready: boolean;
  parts: { payments: boolean; products: boolean; webhook: boolean; licenseSigning: boolean; email: boolean; database: boolean };
}

/** The shop only sells when it can also deliver. The database is optional: without it, lost keys are found through Dodo. */
export function storeReadiness(): Readiness {
  const parts = {
    payments: Boolean(process.env.DODO_PAYMENTS_API_KEY),
    products: PRODUCTS.every((p) => p.draft || p.paused || Boolean(dodoIdFor(p))),
    webhook: Boolean(process.env.DODO_PAYMENTS_WEBHOOK_KEY),
    licenseSigning: createLicenseKey("check", "check") !== null,
    email: Boolean(process.env.RESEND_API_KEY),
    database: isSupabaseConfigured()
  };
  return { ready: parts.payments && parts.products && parts.webhook && parts.licenseSigning && parts.email, parts };
}
