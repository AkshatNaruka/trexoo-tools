import { NextRequest, NextResponse } from "next/server";
import { DodoPaymentsService } from "@/lib/dodo";
import { dodoIdFor, PRODUCTS } from "@/lib/products";
import { storeReadiness } from "@/lib/readiness";

export const dynamic = "force-dynamic";

/**
 * Is the shop able to sell? Anyone gets yes or no. The owner gets the details, including whether
 * each paid app exists in Dodo at the price shown on the site:
 *
 *   curl -H "Authorization: Bearer $DODO_PAYMENTS_API_KEY" https://mac.everytools.top/api/store/status
 */
export async function GET(req: NextRequest) {
  const { ready, parts } = storeReadiness();
  const key = process.env.DODO_PAYMENTS_API_KEY;
  if (!key || req.headers.get("authorization") !== `Bearer ${key}`) return NextResponse.json({ ready });

  const products = await Promise.all(
    PRODUCTS.filter((p) => !p.draft && !p.paused).map(async (p) => {
      const id = dodoIdFor(p);
      const cents = id ? await DodoPaymentsService.getPriceInCents(id) : null;
      const expected = Math.round(p.priceUSD * 100);
      return { app: p.slug, ok: cents === expected, ...(cents === expected ? {} : { site: expected, dodo: cents }) };
    })
  );
  return NextResponse.json({ ready: ready && products.every((p) => p.ok), environment: DodoPaymentsService.getEnvironment(), parts, products });
}
