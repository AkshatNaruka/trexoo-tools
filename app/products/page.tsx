import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { CategoryFilter, ToolGallery } from "@/components/store/ToolList";
import { PRODUCTS } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Mac apps and prices | Trexoo",
  description: "Every Trexoo Mac app with its price. Each is paid for once and free to try.",
  alternates: { canonical: `${SITE_URL}/products` }
};

export default function ProductsPage() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <h1>All apps</h1>
        <p className="st-lead">You pay the price you see, once. Try any app before you buy it.</p>
      </section>
      <section className="st-in" style={{ paddingTop: 0 }}>
        <CategoryFilter />
        <ToolGallery tools={PRODUCTS} />
      </section>
    </Shell>
  );
}
