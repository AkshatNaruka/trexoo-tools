import { FREE_TOOLS } from "./free-tools";
import { GUIDES } from "./guides";
import { ALTERNATIVES } from "./alternatives";
import { formatUSD, NOTARISED, PRODUCTS, tryLabel } from "./products";
import { SAAS_PRODUCTS } from "./saas-products";
import { SITE_URL, SUPPORT_EMAIL } from "./site";

/** Plain text versions of the shop for AI assistants. Built from the same data as the pages. */
const tools = PRODUCTS.filter((p) => !p.draft);

const buying = `## Buying
- Each app is sold on its own, for one payment. There are no subscriptions.${tools.some((p) => p.includes) ? " The six developer tools can also be bought together as a set." : ""} Prices are in US dollars. Tax is added where required.
- Apps marked "7 days free" work fully for 7 days without an account or a card.
- The key arrives by email after payment. One key is for one person, on every Mac they use.
- All sales are final, so people should try an app first: ${SITE_URL}/refund
- Dodo Payments is the merchant of record. To buy, a person opens ${SITE_URL}/checkout?product=SLUG
${NOTARISED ? "" : "- The apps are not notarised by Apple. The install command on each page avoids the macOS warning and checks the published checksum first. People who download in a browser click Open Anyway in System Settings, Privacy & Security.\n"}- Support: ${SUPPORT_EMAIL}`;

const trial = tryLabel;

export function pricingText(): string {
  return `# Trexoo prices

Small Mac apps, each paid for once.

| App | Price | Trial | Runs on | Page |
| :-- | :-- | :-- | :-- | :-- |
${tools.map((p) => `| ${p.name} | ${formatUSD(p.priceUSD)} | ${trial(p)} | ${p.copy?.os ?? "macOS 14 or later"} | ${SITE_URL}/${p.slug} |`).join("\n")}

${buying}
`;
}

export function shortText(): string {
  return `# Trexoo

> Small Mac apps that each do a single job. Paid for once.

## Apps
${tools.map((p) => `- [${p.name}](${SITE_URL}/${p.slug}): ${p.line}. ${formatUSD(p.priceUSD)} once, ${trial(p)}.`).join("\n")}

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

export function fullText(): string {
  return `# Trexoo, all apps in detail

${tools.map((p) => `## ${p.name}
${p.line}. ${formatUSD(p.priceUSD)} once, ${trial(p)}. ${p.copy?.os ?? "macOS 14 or later"}.
Page: ${SITE_URL}/${p.slug}
${p.includes ? "" : `Download: ${p.downloadUrl}\n`}Install: ${p.terminalCommand}

${p.description}

${p.keyFeatures.map((f) => `- ${f}`).join("\n")}
${p.copy ? `\nWhat it does not do:\n${p.copy.limits.map((l) => `- ${l}`).join("\n")}\n\n${(p.copy.faqs ?? []).map((f) => `${f.question} ${f.answer}`).join("\n")}` : ""}`).join("\n\n")}

${buying}
`;
}

export function markdown(text: string): Response {
  return new Response(text, { headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
}
