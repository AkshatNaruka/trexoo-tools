import crypto from "crypto";

const PUBLIC_KEY_RAW_B64 = "ot42UeFC2cc0NOPDYk+b9ZjA+FSKYJA84wr6aKXzzDo=";
const ED25519_SPKI_PREFIX = Buffer.from("302a300506032b6570032100", "hex");

function toBase64Url(buf: Buffer): string {
  return buf.toString("base64").replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

function fromBase64Url(str: string): Buffer {
  let b64 = str.replace(/-/g, "+").replace(/_/g, "/");
  const pad = b64.length % 4;
  if (pad) b64 += "=".repeat(4 - pad);
  return Buffer.from(b64, "base64");
}

export function signOfflineLicenseKey(
  slug: string,
  orderId: string,
  plan = "personal-1mac"
): { key: string; mode: "ed25519-signed" | "demo-unsigned" } {
  const pemRaw = process.env.TREXOO_LICENSE_PRIVATE_KEY || process.env.SPACEEX_LICENSE_PRIVATE_KEY;
  const prefix = slug === "spaceex" ? "SPEX-" : "TREX-";

  if (!pemRaw) {
    return {
      key: `${prefix}DEMO-${orderId.slice(-8).toUpperCase()}`,
      mode: "demo-unsigned"
    };
  }

  const pem = pemRaw.replace(/\\n/g, "\n");
  const privateKey = crypto.createPrivateKey(pem);
  const payload = Buffer.from(`${slug}:${orderId}:${plan}`, "utf8");
  const signature = crypto.sign(null, payload, privateKey);
  return {
    key: `${prefix}${toBase64Url(payload)}.${toBase64Url(signature)}`,
    mode: "ed25519-signed"
  };
}

export function verifyOfflineLicenseKey(key: string): { valid: boolean; payload?: string } {
  const trimmed = (key || "").trim();
  if (!trimmed.startsWith("SPEX-") && !trimmed.startsWith("TREX-")) return { valid: false };
  const parts = trimmed.slice(5).split(".");
  if (parts.length !== 2) return { valid: false };
  const payload = fromBase64Url(parts[0]);
  const signature = fromBase64Url(parts[1]);
  const spki = Buffer.concat([ED25519_SPKI_PREFIX, Buffer.from(PUBLIC_KEY_RAW_B64, "base64")]);
  const pubKey = crypto.createPublicKey({ key: spki, format: "der", type: "spki" });
  const valid = crypto.verify(null, payload, pubKey, signature);
  return { valid, payload: valid ? payload.toString("utf8") : undefined };
}
