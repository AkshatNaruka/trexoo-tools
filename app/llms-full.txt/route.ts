import { markdown, fullText } from "@/lib/agent-text";

export const dynamic = "force-static";

export function GET() {
  return markdown(fullText());
}
