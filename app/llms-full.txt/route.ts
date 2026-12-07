import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/products";
import { SAAS_PRODUCTS } from "@/lib/saas-products";
import { ALTERNATIVES } from "@/lib/alternatives";

export const dynamic = "force-static";

export async function GET() {
  const markdown = `# Trexoo.ai Complete Knowledge Base & Product Specifications

> Full machine-readable documentation of Trexoo (https://mac.everytools.top).
> Built by Akshat Naruka.

## Overview
Trexoo provides lightweight, privacy-respecting native macOS and iOS software alongside production web SaaS applications.

## Technical Architecture & Security Model
- **Offline Integrity**: Apps do not connect to external network sockets for telemetry, analytics, or licensing.
- **Hardware Acceleration**: SHA-256/CryptoKit computations leverage Apple Silicon cryptographic hardware extensions.
- **Packaging**: Distributed as signed macOS .zip archives and direct installations.
- **Pricing Policy**: Strict anti-subscription guarantee. All native tools are single one-time lifetime purchases.

## Standalone macOS Utilities Catalog
${PRODUCTS.map(
  (p) => `### ${p.name}
- Slug: ${p.slug}
- Tagline: ${p.tagline}
- Category: ${p.category}
- Platform: ${p.platform}
- One-Time Price: $${p.priceUSD} USD
- Canonical URL: https://mac.everytools.top/${p.slug}
- Direct Download: https://mac.everytools.top${p.downloadUrl}
- CLI One-Liner: \`${p.terminalCommand}\`
- Problem Solved: ${p.problemStatement}
- Solution: ${p.solutionStatement}
- Features:
${p.keyFeatures.map((f) => `  * ${f}`).join("\n")}
`
).join("\n")}

## Cloud SaaS & Web Applications Catalog
${SAAS_PRODUCTS.map(
  (s) => `### ${s.name}
- Category: ${s.category}
- Tagline: ${s.tagline}
- Live URL: ${s.url}
- Pricing: ${s.pricing}
- Description: ${s.description}
- Features:
${s.keyFeatures.map((f) => `  * ${f}`).join("\n")}
- Technology Tags: ${s.tags.join(", ")}
`
).join("\n")}

## Alternative Competitor Breakdown
${ALTERNATIVES.map(
  (a) => `### Comparison: ${a.title}
- Competitor: ${a.competitorName}
- Trexoo Solution: ${a.targetToolSlug}
- Price Comparison: Trexoo (${a.pricingComparison.trexooPrice}) vs Competitor (${a.pricingComparison.competitorPrice})
- Analysis: ${a.editorialAnalysis}
- Key Metric Differences:
${a.metrics.map((m) => `  * ${m.label}: Trexoo = ${m.trexooValue} | ${a.competitorName} = ${m.competitorValue}`).join("\n")}
`
).join("\n")}

## Machine-Readable Endpoints & Specifications
- **AI Agent Pricing Specification**: https://mac.everytools.top/pricing.md
- **Concise LLM Context**: https://mac.everytools.top/llms.txt
- **XML Sitemap**: https://mac.everytools.top/sitemap.xml
- **Robots Policy**: https://mac.everytools.top/robots.txt

## Developer & Founder Profile
- Founder: Akshat Naruka
- Education: SRM University (B.Tech in Computer Science)
- Experience: Siemens (Software Developer), Infosys (iOS Developer)
- Website: https://akshatnaruka.github.io/Portoflio/
- LinkedIn: https://www.linkedin.com/in/akshatnaruka/
- GitHub: https://github.com/AkshatNaruka
- Twitter/X: https://x.com/probiex007
- Schedule Call: https://cal.com/trexoo
`;

  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
