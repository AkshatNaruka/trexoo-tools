import { markdown, productText } from "@/lib/agent-text";
import { PRODUCTS } from "@/lib/products";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map(({ slug }) => ({ slug }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = PRODUCTS.find((item) => item.slug === slug);
  if (!product) return new Response(null, { status: 404 });
  return markdown(`# ${productText(product)}\n`);
}
