import { Metadata } from "next";
import { notFound } from "next/navigation";
import { Shell } from "@/components/store/Shell";
import { CategoryFilter, ToolGallery } from "@/components/store/ToolList";
import { CATEGORIES, getCategoryBySlug } from "@/lib/categories";
import { PRODUCTS } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

interface PageProps {
  params: Promise<{ category: string }>;
}

export const dynamicParams = false;

export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const category = getCategoryBySlug((await params).category);
  if (!category) return {};
  return { title: `${category.tagline} | Trexoo`, description: category.description, alternates: { canonical: `${SITE_URL}/category/${category.slug}` } };
}

export default async function CategoryPage({ params }: PageProps) {
  const category = getCategoryBySlug((await params).category);
  if (!category) notFound();
  return (
    <Shell>
      <section className="st-in st-hero">
        <h1>{category.tagline}</h1>
        <p className="st-lead">{category.description}</p>
      </section>
      <section className="st-in" style={{ paddingTop: 0 }}>
        <CategoryFilter current={category.slug} />
        <ToolGallery tools={PRODUCTS.filter((p) => category.productSlugs.includes(p.slug))} />
      </section>
    </Shell>
  );
}
