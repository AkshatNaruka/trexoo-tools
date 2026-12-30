import { FREE_TOOLS } from "./free-tools";
import { GUIDES } from "./guides";
import { ALTERNATIVES } from "./alternatives";
import { formatUSD, NOTARISED, PRODUCTS, tryLabel } from "./products";
import { SAAS_PRODUCTS } from "./saas-products";
import { SITE_URL, SUPPORT_EMAIL } from "./site";

/** Plain text versions of the shop for AI assistants. Built from the same data as the pages. */
const tools = PRODUCTS;
const offer = (p: typeof tools[number]) => p.draft ? `Coming soon, planned price ${formatUSD(p.priceUSD)} once` :
  p.paused ? "Currently free, sales paused" : `${formatUSD(p.priceUSD)} once, ${tryLabel(p)}`;

const buying = `## Buying
- Each paid app is sold on its own, for one payment. There are no subscriptions and no time-limited trials.${tools.some((p) => p.includes) ? " The six developer tools can also be bought together as a set." : ""} Prices are in US dollars. Tax is added where required.
- Apps marked "free + pro" (and SpaceEX "free to scan, pro to clean") can be downloaded for free and keep their free features forever; a one-time offline license key unlocks Pro.
- Apps marked "one-time purchase" require payment before downloading and include a personal download link and installer after checkout.
- The key arrives by email after payment. One key is for one person, on every Mac they use.
- Refund rules: ${SITE_URL}/refund
- Dodo Payments is the merchant of record. To buy, a person opens ${SITE_URL}/checkout?product=SLUG
${NOTARISED ? "" : "- The apps are not notarised by Apple. The install command on each page avoids the macOS warning and checks the published checksum first. People who download in a browser click Open Anyway in System Settings, Privacy & Security.\n"}- Support: ${SUPPORT_EMAIL}`;

export function pricingText(): string {
  return `# Trexoo prices

Paid apps have a one-time price in USD. Upcoming apps cannot be purchased yet.

| App | Price | Model | Runs on | Page |
| :-- | :-- | :-- | :-- | :-- |
${tools.map((p) => `| ${p.name} | ${p.paused ? "Free" : p.draft ? `Planned ${formatUSD(p.priceUSD)}` : formatUSD(p.priceUSD)} | ${p.draft ? "Coming soon" : tryLabel(p)} | ${p.copy?.os ?? "macOS 13 or later, Apple silicon or Intel"} | ${SITE_URL}/${p.slug} |`).join("\n")}

${buying}
`;
}

export function shortText(): string {
  return `# Trexoo

> Small Mac apps that each do a single job. Paid for once.

## Apps
${tools.map((p) => `- [${p.name}](${SITE_URL}/${p.slug}): ${p.line}. ${offer(p)}. [Details](${SITE_URL}/${p.slug}/llms.txt)`).join("\n")}

${buying}

## Comparisons
${ALTERNATIVES.map((a) => `- [${a.title}](${SITE_URL}/alternatives/${a.slug}): ${a.summary}`).join("\n")}

## Free tools in the browser
${FREE_TOOLS.map((t) => `- [${t.heading}](${SITE_URL}/free/${t.slug}): ${t.lead}`).join("\n")}

## Guides
${GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.answer}`).join("\n")}

## Web apps by the same maker
${SAAS_PRODUCTS.map((s) => `- [${s.name}](${s.url}): ${s.tagline}`).join("\n")}

## More
- [Everything in one file](${SITE_URL}/llms-full.txt)
- [Prices](${SITE_URL}/pricing.md)
`;
}

export function productText(p: typeof tools[number]): string {
  const accessLines = p.draft
    ? ""
    : p.accessModel === "free-pro"
      ? `Download: ${p.downloadUrl}\nInstall: ${p.terminalCommand}`
      : `Buy: ${SITE_URL}/checkout?product=${p.slug}\nNote: One-time purchase with personal download link and installer sent after checkout.`;
  return `${p.name}
${p.line}. ${offer(p)}. ${p.copy?.os ?? "macOS 13 or later, Apple silicon or Intel"}.
Page: ${SITE_URL}/${p.slug}
${accessLines}

${p.description}

${p.keyFeatures.map((f) => `- ${f}`).join("\n")}
${p.copy ? `\nWhat it does not do:\n${p.copy.limits.map((l) => `- ${l}`).join("\n")}\n\n${(p.copy.faqs ?? []).map((f) => `${f.question} ${f.answer}`).join("\n")}` : ""}`.trim();
}

export function fullText(): string {
  return `# Trexoo, all apps in detail

${tools.map((p) => `## ${productText(p)}`).join("\n\n")}

${buying}
`;
}

export function markdown(text: string): Response {
  return new Response(text, { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
