import { markdown, pricingText } from "@/lib/agent-text";

export const dynamic = "force-static";

export function GET() {
  return markdown(pricingText());
}
