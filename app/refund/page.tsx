import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refunds | Trexoo",
  description: "All sales are final. Try an app for free before you buy it.",
  alternates: { canonical: `${SITE_URL}/refund` }
};

export default function RefundPage() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <div className="st-doc">
          <h1>Refunds</h1>
          <p className="st-lead">All sales are final. We do not give money back if you change your mind, so please try an app first.</p>
          <h2>Try before you buy</h2>
          <p>Most apps work fully for 7 days, with no account and no card. SpaceEX scans your Mac and shows you everything for free, and asks for a key only when you want it to clean. That is enough time to see if an app is right for you.</p>
          <h2>If something is wrong</h2>
          <p>Write to <a className="st-link" href={`mailto:${SUPPORT_EMAIL}?subject=Problem with my order`}>{SUPPORT_EMAIL}</a> if your key did not arrive, you were charged twice, or an app does not do what its page says. We will put it right.</p>
          <h2>Your rights</h2>
          <p>Dodo Payments sells you the app and handles the payment, so its buyer terms apply too. Nothing here limits the rights you have under the law where you live.</p>
        </div>
      </section>
    </Shell>
  );
}
