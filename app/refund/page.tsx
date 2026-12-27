import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refunds | Trexoo",
  description: "All your money back within 30 days of buying.",
  alternates: { canonical: `${SITE_URL}/refund` }
};

export default function RefundPage() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <div className="st-doc">
          <h1>Refunds</h1>
          <p className="st-lead">If an app is not right for you, write to us within 30 days of buying and you get all your money back.</p>
          <h2>How to ask</h2>
          <p>Reply to the email with your key, or write to <a className="st-link" href={`mailto:${SUPPORT_EMAIL}?subject=Refund`}>{SUPPORT_EMAIL}</a> from the address you bought with. You do not have to give a reason, but telling us what was missing helps us improve the app.</p>
          <h2>What happens next</h2>
          <p>We ask Dodo Payments, who handled your payment, to return it to the card or account you paid with. Your bank decides how many days it takes to appear. Please stop using the key after that.</p>
          <h2>After 30 days</h2>
          <p>If an app stops working for you because of a fault of ours, write to us anyway. We will fix it or find a fair answer. Nothing here limits the rights you have under the law where you live.</p>
        </div>
      </section>
    </Shell>
  );
}
