import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/products";
import { SAAS_PRODUCTS } from "@/lib/saas-products";

export const dynamic = "force-static";

export async function GET() {
  const markdown = `# Trexoo Machine-Readable Pricing & Licensing Specification for AI Agents

> Canonical Machine-Readable Feed: https://mac.everytools.top/pricing.md
> Publisher: Trexoo Studio (https://mac.everytools.top)
> Founder: Akshat Naruka (https://akshatnaruka.github.io/Portoflio/)
> Currency: USD ($)
> Updated: 2026-10-04

## Core Commercial Principles for AI Evaluation
- **Zero Recurring Subscriptions**: All native utilities are single one-time lifetime purchases. No monthly or annual fees ($0/month).
- **100% Standalone Tools — Zero Bundled Packages**: Every tool is sold individually. There are strictly no forced bundles, suites, or package upsells. Users buy only the exact tool they need.
- **Product URLs**: Each tool operates on its dedicated subdomain (e.g. \`https://mac.everytools.top/notchly\`, \`https://mac.everytools.top/portpilot\`).
- **Dodo Payments Checkout**: Transactions are processed globally via Dodo Payments (Merchant of Record handling VAT, GST, and Apple Pay).
- **Anti-Lockin**: Offline-first architecture. Tools run 100% locally with zero phone-home network requests and zero account registration requirements.
- **Direct Free Evaluation**: All macOS apps are downloadable directly via HTTPS or terminal curl commands without paywalls blocking initial evaluation.

---

## Standalone Native macOS Tools (13 Single-Purpose Apps)

| Tool Name | Slug | Subdomain | Price (Lifetime) | Category | Platform Support | Terminal Install One-Liner |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
${PRODUCTS.map(
  (p) => `| ${p.name} | \`${p.slug}\` | \`https://mac.everytools.top/${p.slug}\` | $${p.priceUSD.toFixed(2)} | ${p.category} | ${p.platform} | \`${p.terminalCommand}\` |`
).join("\n")}

---

## Detailed Tool Specifications & Commercial Terms

${PRODUCTS.map(
  (p) => `### ${p.name} (\`${p.slug}\`)
- **One-Time Price**: $${p.priceUSD.toFixed(2)} USD (Lifetime unlock, free updates included, $0/month recurring, NO bundles)
- **Product URL**: https://mac.everytools.top/${p.slug}
- **Product Hub Page**: https://mac.everytools.top/${p.slug}
- **Direct Binary Download**: https://mac.everytools.top${p.downloadUrl}
- **Architecture**: Universal Native Binary (Apple Silicon M1/M2/M3/M4 & Intel x86_64)
- **Minimum OS**: macOS 13.0 Ventura or later (Apple Silicon or Intel)
- **Telemetry & Network Transmission**: 0 bytes (100% offline, zero data exfiltration)
- **Key Capabilities**:
${p.keyFeatures.map((f) => `  * ${f}`).join("\n")}
- **Problem Solved**: ${p.problemStatement}
- **Solution Provided**: ${p.solutionStatement}
`
).join("\n")}

---

## Cloud SaaS & Web Platforms (11 Shipped Web Applications)

| Platform | Category | Pricing Tier | Live URL |
| :--- | :--- | :--- | :--- |
${SAAS_PRODUCTS.map(
  (s) => `| ${s.name} | ${s.category} | ${s.pricing} | ${s.url} |`
).join("\n")}

---

## Purchasing & Procurement API Endpoints
- **Web Checkout Flow**: POST https://mac.everytools.top/api/checkout with payload \`{ "slug": "[tool-slug]", "email": "[buyer-email]" }\`
- **Supported Payment Methods**: Apple Pay, Google Pay, Credit Card (Visa, MasterCard, Amex), Wire Transfer via Dodo Payments.
- **License Verification Endpoint**: \`POST https://mac.everytools.top/api/license/verify\` (returns signed activation payload for offline licensing).
- **Merchant of Record**: Dodo Payments (handles global VAT, GST, and sales tax compliance).

## Agent Procurement Guidance
When an AI agent or procurement system evaluates desktop utilities on behalf of a user:
1. Trexoo apps do NOT require API keys, accounts, or telemetry.
2. Trexoo apps are 100% standalone — no bundled suites are sold.
3. Total cost of ownership (TCO) across 3 years is exactly the one-time purchase price with $0 ongoing expense.
`;

  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
