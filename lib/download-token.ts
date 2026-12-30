import crypto from "crypto";

const DEFAULT_TTL_SECONDS = 7 * 24 * 60 * 60;

export interface DownloadTokenClaims {
  /** Product slug bought (e.g. "captionwala" or "devset"). */
  slug: string;
  /** Dodo payment ID that authorizes this download. */
  paymentId: string;
  /** Unix timestamp (seconds) when the link expires. */
  exp: number;
}

function getSecret(): Buffer | null {
  const explicit = process.env.TREXOO_DOWNLOAD_SECRET;
  if (explicit && explicit.length >= 16) {
    return crypto.createHash("sha256").update(explicit).digest();
  }
  const pem = (process.env.TREXOO_LICENSE_PRIVATE_KEY || process.env.SPACEEX_LICENSE_PRIVATE_KEY)?.replace(/\\n/g, "\n");
  if (!pem) return null;
  return crypto.createHmac("sha256", pem).update("trexoo-download-token-v1").digest();
}

function toBase64Url(buf: Buffer): string {
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(str: string): Buffer | null {
  if (!/^[A-Za-z0-9_-]+$/.test(str)) return null;
  let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4;
  if (pad) b64 += "=".repeat(4 - pad);
  return Buffer.from(b64, "base64");
}

/**
 * Creates a stateless HMAC-SHA256 download token for a paid order.
 * Returns null if no signing secret is configured.
 */
export function createDownloadToken(
  slug: string,
  paymentId: string,
  ttlSeconds: number = DEFAULT_TTL_SECONDS
): string | null {
  const secret = getSecret();
  if (!secret || !slug || !paymentId) return null;
  const payload = Buffer.from(
    JSON.stringify({ s: slug, p: paymentId, e: Math.floor(Date.now() / 1000) + ttlSeconds }),
    "utf8"
  );
  const sig = crypto.createHmac("sha256", secret).update(payload).digest();
  return `${toBase64Url(payload)}.${toBase64Url(sig)}`;
}

/**
 * Verifies a download token's signature and expiry.
 * Returns decoded claims or null if invalid, tampered, or expired.
 */
export function verifyDownloadToken(token: string | null | undefined): DownloadTokenClaims | null {
  if (!token) return null;
  const secret = getSecret();
  if (!secret) return null;
  const parts = token.trim().split(".");
  if (parts.length !== 2) return null;
  const payload = fromBase64Url(parts[0]);
  const sig = fromBase64Url(parts[1]);
  if (!payload || !sig) return null;
  const expected = crypto.createHmac("sha256", secret).update(payload).digest();
  if (sig.length !== expected.length || !crypto.timingSafeEqual(sig, expected)) return null;
  try {
    const parsed = JSON.parse(payload.toString("utf8")) as { s?: unknown; p?: unknown; e?: unknown };
    if (typeof parsed.s !== "string" || typeof parsed.p !== "string" || typeof parsed.e !== "number") {
      return null;
    }
    if (parsed.e <= Math.floor(Date.now() / 1000)) return null;
    return { slug: parsed.s, paymentId: parsed.p, exp: parsed.e };
  } catch {
    return null;
  }
}
