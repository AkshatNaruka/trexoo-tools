import { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, getCategoryBySlug } from "@/lib/categories";
import { PRODUCTS } from "@/lib/products";
import { TrexooCatalogPage } from "@/components/home/TrexooCatalogPage";

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return CATEGORIES.map((cat) => ({
    category: cat.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);

  if (!cat) {
    return { title: "Category Not Found — Trexoo" };
  }

  return {
    title: `${cat.name} — ${cat.tagline} | Trexoo`,
    description: cat.description,
    keywords: cat.keywords,
    alternates: {
      canonical: `https://mac.everytools.top/category/${cat.slug}`,
    },
    openGraph: {
      title: `${cat.name} — Native macOS Micro-Tools`,
      description: cat.description,
      url: `https://mac.everytools.top/category/${cat.slug}`,
      siteName: "Trexoo",
      type: "website",
    },
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category: slug } = await params;
  const cat = getCategoryBySlug(slug);

  if (!cat) {
    notFound();
  }

  const categoryProducts = PRODUCTS.filter((p) =>
    cat.productSlugs.includes(p.slug)
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `${cat.name} — Native Mac Tools`,
    description: cat.description,
    url: `https://mac.everytools.top/category/${cat.slug}`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: categoryProducts.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        url: `https://mac.everytools.top/${p.slug}`,
        description: p.description,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <TrexooCatalogPage initialCategorySlug={cat.slug} />
    </>
  );
}
