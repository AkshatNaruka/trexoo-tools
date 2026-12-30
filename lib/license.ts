import crypto from "crypto";
import type { Product } from "./products";

// Multiple accepted signing keys. The first is the key baked into shipped
// binaries; the second is the key this site signs new licences with. Keeping
// both means older keys stay valid while new orders verify too.
const ACCEPTED_PUBLIC_KEYS_B64 = [
  "ot42UeFC2cc0NOPDYk+b9ZjA+FSKYJA84wr6aKXzzDo=",
  "s7n/iJ6DyvlBVOklJjbrpA87865WXVM849TKWnQ2VNs="
];
const ED25519_SPKI_PREFIX = Buffer.from("302a300506032b6570032100", "hex");

/** Test mode only works with the throwaway test key, so a test purchase can never produce a real key. */
function isTestMode(): boolean {
  return process.env.DODO_PAYMENTS_ENVIRONMENT !== "live_mode";
}

/** Lets the local checkout test sign with a throwaway key. Ignored in production. */
function acceptedKeys(): string[] {
  const test = process.env.LICENSE_TEST_PUBLIC_KEY;
  // Test mode accepts only test keys. A live signing key is refused rather than trusted.
  if (isTestMode()) return process.env.NODE_ENV !== "production" && test ? [test] : [];
  return process.env.NODE_ENV !== "production" && test
    ? [...ACCEPTED_PUBLIC_KEYS_B64, test]
    : ACCEPTED_PUBLIC_KEYS_B64;
}

function toBase64Url(buf: Buffer): string {
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(str: string): Buffer {
  let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4;
  if (pad) b64 += "=".repeat(4 - pad);
  return Buffer.from(b64, "base64");
}

/**
 * Makes the key a buyer pastes into the app. Returns null when this server cannot make one that
 * the apps accept, so nobody is ever sent a key that does not work.
 * The same order always gives the same key, which makes sending it again safe.
 */
export function createLicenseKey(slug: string, orderId: string): string | null {
  const pem = (process.env.TREXOO_LICENSE_PRIVATE_KEY || process.env.SPACEEX_LICENSE_PRIVATE_KEY)?.replace(/\\n/g, "\n");
  if (!pem) return null;
  try {
    const payload = Buffer.from(`${slug}:${orderId}:personal`, "utf8");
    const signature = crypto.sign(null, payload, crypto.createPrivateKey(pem));
    const key = `${slug === "spaceex" ? "SPEX-" : "TREX-"}${toBase64Url(payload)}.${toBase64Url(signature)}`;
    return verifyOfflineLicenseKey(key).valid ? key : null;
  } catch {
    return null;
  }
}

/** The key for an order, or one key on each line for a set. All or none, so nobody gets half a set. */
export function createOrderKeys(product: Product, orderId: string): string | null {
  const keys = (product.includes ?? [product.slug]).map((slug) => createLicenseKey(slug, orderId));
  return keys.every(Boolean) ? keys.join("\n") : null;
}

export function verifyOfflineLicenseKey(key: string): { valid: boolean; payload?: string } {
  const trimmed = (key || "").trim();
  if (!trimmed.startsWith("SPEX-") && !trimmed.startsWith("TREX-")) return { valid: false };
  const parts = trimmed.slice(5).split(".");
  if (parts.length !== 2) return { valid: false };
  const payload = fromBase64Url(parts[0]);
  const signature = fromBase64Url(parts[1]);
  for (const raw of acceptedKeys()) {
    const spki = Buffer.concat([ED25519_SPKI_PREFIX, Buffer.from(raw, "base64")]);
    const pubKey = crypto.createPublicKey({ key: spki, format: "der", type: "spki" });
    if (crypto.verify(null, payload, pubKey, signature)) {
      return { valid: true, payload: payload.toString("utf8") };
    }
  }
  return { valid: false };
}
