import { Shell } from "@/components/store/Shell";
import { ToolList } from "@/components/store/ToolList";
import { PRODUCTS } from "@/lib/products";

export default function NotFound() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <h1>There is no page here</h1>
        <p className="st-lead">The address may have changed. All the apps are below.</p>
      </section>
      <section className="st-in" style={{ paddingTop: 0 }}><ToolList tools={PRODUCTS} /></section>
    </Shell>
  );
}
