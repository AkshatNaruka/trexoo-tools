import { NextResponse } from "next/server";
import { PRODUCTS } from "@/lib/products";
import { SAAS_PRODUCTS } from "@/lib/saas-products";
import { ALTERNATIVES } from "@/lib/alternatives";

export const dynamic = "force-static";

export async function GET() {
  const markdown = `# Trexoo — Native macOS/iOS Micro-Tools & Cloud SaaS Platforms

> Trexoo (https://tools.saasuji.com) builds focused, blisteringly fast native macOS & iOS utilities and modern web SaaS platforms. Founded by Akshat Naruka.
> All macOS tools are 100% offline, privacy-first, and available as one-time lifetime purchases with zero recurring subscriptions.

## Core Philosophy
- **Zero Subscriptions**: Buy once, own forever. No accounts, no recurring charges, no license servers phoning home.
- **100% Offline & Private**: Zero telemetry, zero cloud exfiltration. All data processing occurs locally in-memory or on-disk.
- **Apple Silicon Native**: Compiled natively in Swift and SwiftUI for M1–M4 and Intel architectures. 0.1s cold launch time.
- **Customer First**: Clean, minimalist UI without advertising, tracking scripts, or background daemons.

## Standalone macOS & iOS Native Utilities (13 Apps)
${PRODUCTS.map(
  (p) => `### ${p.name} ($${p.priceUSD} Lifetime)
- **Tagline**: ${p.tagline}
- **Category**: ${p.category} | Platform: ${p.platform}
- **URL**: https://tools.saasuji.com/${p.slug}
- **Download**: https://tools.saasuji.com${p.downloadUrl}
- **Key Features**:
${p.keyFeatures.map((f) => `  - ${f}`).join("\n")}
`
).join("\n")}

## Cloud SaaS & Web Applications (11 Shipped Platforms)
${SAAS_PRODUCTS.map(
  (s) => `### ${s.name} (${s.pricing})
- **Tagline**: ${s.tagline}
- **Category**: ${s.category}
- **Live URL**: ${s.url}
- **Description**: ${s.description}
- **Key Features**:
${s.keyFeatures.map((f) => `  - ${f}`).join("\n")}
`
).join("\n")}

## Alternative Comparisons & Guides
${ALTERNATIVES.map(
  (a) => `- [${a.title}](https://tools.saasuji.com/alternatives/${a.slug}): ${a.summary}`
).join("\n")}

## Machine-Readable Feeds for AI Agents
- **AI Agent Pricing Specification**: https://tools.saasuji.com/pricing.md
- **Full Technical Documentation**: https://tools.saasuji.com/llms-full.txt
- **XML Sitemap**: https://tools.saasuji.com/sitemap.xml

## Contact & Links
- Website: https://tools.saasuji.com
- Founder: Akshat Naruka (https://akshatnaruka.github.io/Portoflio/)
- Email: narukaakshat@gmail.com
- Twitter/X: https://x.com/probiex007
- GitHub: https://github.com/AkshatNaruka
- Schedule a Call: https://cal.com/trexoo
`;

  return new NextResponse(markdown, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
