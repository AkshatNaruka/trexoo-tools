import { Metadata } from "next";
import { OrderStatus } from "@/components/store/OrderStatus";
import { Shell } from "@/components/store/Shell";

// The address holds the payment number, so it must not be passed on to other sites or indexed.
export const metadata: Metadata = { title: "Your order | Trexoo", robots: { index: false }, referrer: "no-referrer" };

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ payment_id?: string | string[] }> }) {
  const { payment_id: id } = await searchParams;
  return (
    <Shell>
      <section className="st-in st-hero"><OrderStatus paymentId={typeof id === "string" ? id : ""} /></section>
    </Shell>
  );
}
