import { NextRequest, NextResponse } from "next/server";
import { verifyOfflineLicenseKey } from "@/lib/license";

/** Says whether a key is genuine and which app it opens. The apps check keys themselves, without this. */
export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { valid, payload } = verifyOfflineLicenseKey(String(body.key ?? ""));
  if (!valid) return NextResponse.json({ valid: false });
  return NextResponse.json({ valid: true, app: payload?.split(":")[0] });
}
