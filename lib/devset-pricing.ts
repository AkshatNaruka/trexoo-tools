export interface DevSetAppInfo {
  slug: string;
  name: string;
  priceCents: number;
  job: string;
}

export const DEVSET_PRICE_CENTS = 1499;

export const DEVSET_APPS: readonly DevSetAppInfo[] = [
  { slug: "portpilot", name: "PortPilot", priceCents: 999, job: "See which project owns port 3000 and stop it" },
  { slug: "jsonlens", name: "JSONLens", priceCents: 499, job: "Validate, query, diff and redact JSON offline" },
  { slug: "textdiff", name: "TextDiff", priceCents: 599, job: "Diff text, folders, JSON and keyed CSV tables" },
  { slug: "timestamp", name: "Timestamp", priceCents: 399, job: "Decode logs, epochs, UUIDv7/ULID and DST warnings" },
  { slug: "hashcheck", name: "HashCheck", priceCents: 399, job: "Verify SHA-256 manifests and inspect releases" },
  { slug: "subnetmate", name: "SubnetMate", priceCents: 699, job: "Plan VLSM, IPv6, route summaries and AWS templates" },
];

export const DEVSET_APP_BY_SLUG: Record<string, DevSetAppInfo> = Object.fromEntries(
  DEVSET_APPS.map((app) => [app.slug, app])
);

export type DevSetRecommendation = "none" | "singles" | "set";

export interface DevSetEvaluation {
  selected: DevSetAppInfo[];
  owned: DevSetAppInfo[];
  needed: DevSetAppInfo[];
  singlesCents: number;
  setPriceCents: number;
  recommendation: DevSetRecommendation;
  savingsWithSinglesCents: number;
  savingsWithSetCents: number;
}

export function formatCents(cents: number): string {
  const abs = Math.abs(Math.round(cents));
  const dollars = Math.floor(abs / 100);
  const rem = abs % 100;
  const sign = cents < 0 ? "-" : "";
  return `${sign}$${dollars}.${String(rem).padStart(2, "0")}`;
}

export function evaluateDevSet(
  selectedSlugs: readonly string[],
  ownedSlugs: readonly string[] = []
): DevSetEvaluation {
  const validSlugs = new Set(DEVSET_APPS.map((a) => a.slug));
  const selectedSet = new Set(selectedSlugs.filter((s) => validSlugs.has(s)));
  const ownedSet = new Set(ownedSlugs.filter((s) => validSlugs.has(s)));

  const selected = DEVSET_APPS.filter((a) => selectedSet.has(a.slug));
  const owned = DEVSET_APPS.filter((a) => ownedSet.has(a.slug));
  const needed = selected.filter((a) => !ownedSet.has(a.slug));
  const singlesCents = needed.reduce((sum, app) => sum + app.priceCents, 0);

  let recommendation: DevSetRecommendation = "none";
  let savingsWithSinglesCents = 0;
  let savingsWithSetCents = 0;

  if (needed.length > 0) {
    if (singlesCents <= DEVSET_PRICE_CENTS) {
      recommendation = "singles";
      savingsWithSinglesCents = DEVSET_PRICE_CENTS - singlesCents;
    } else {
      recommendation = "set";
      savingsWithSetCents = singlesCents - DEVSET_PRICE_CENTS;
    }
  }

  return {
    selected,
    owned,
    needed,
    singlesCents,
    setPriceCents: DEVSET_PRICE_CENTS,
    recommendation,
    savingsWithSinglesCents,
    savingsWithSetCents,
  };
}
