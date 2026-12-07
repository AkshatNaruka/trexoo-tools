import { NextRequest, NextResponse } from "next/server";
import { verifyOfflineLicenseKey } from "@/lib/license";

function isLegacyFormat(rawKey: string): boolean {
  const key = (rawKey || "").trim().toUpperCase();
  if (key.split("-").length >= 3 && key.startsWith("TREX-")) return true;
  const clean = key.replace(/-/g, "");
  return clean.length >= 12 && key.startsWith("TREX");
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    const key = String(body.key || "").trim();
    const toolId = String(body.toolId || "unknown");

    const ed25519 = verifyOfflineLicenseKey(key);
    if (ed25519.valid) {
      return NextResponse.json({
        valid: true,
        mode: "ed25519-verified",
        toolId,
        payload: ed25519.payload
      });
    }

    if (isLegacyFormat(key)) {
      return NextResponse.json({
        valid: true,
        mode: "legacy-format",
        toolId
      });
    }

    return NextResponse.json(
      { valid: false, mode: "rejected", toolId, reason: "Invalid or unrecognized license key." },
      { status: 200 }
    );
  } catch (e) {
    return NextResponse.json(
      { valid: false, mode: "error", reason: e instanceof Error ? e.message : "Verify failed." },
      { status: 400 }
    );
  }
}
