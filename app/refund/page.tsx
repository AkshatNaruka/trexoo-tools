import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Refunds | Trexoo",
  description: "Refund rules for Free + Pro apps and one-time purchase Mac apps.",
  alternates: { canonical: `${SITE_URL}/refund` }
};

export default function RefundPage() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <div className="st-doc">
          <h1>Refunds</h1>
          <p className="st-lead">Two simple rules, matching how each app is sold.</p>
          <h2>Free + Pro apps</h2>
          <p>Notchly, SpaceEX, ImageShrink, QRForge, JSONLens, and TextDiff include a free version with no time limit. Please use the free version on your Mac before upgrading. Pro upgrades are final unless your key does not arrive, you are charged twice, or the app does not do what its page says.</p>
          <h2>One-time purchase apps</h2>
          <p>CaptionWala, PortPilot, SubnetMate, HashCheck, Timestamp, Images2PDF, DateCalc, MarginCalc, and the Developer set do not include a free trial. If an app cannot run on your Mac or does not do what its page says, write to us within 7 days and we will put it right or refund it.</p>
          <h2>If something is wrong</h2>
          <p>Write to <a className="st-link" href={`mailto:${SUPPORT_EMAIL}?subject=Problem with my order`}>{SUPPORT_EMAIL}</a> with your order ID and macOS version. We will respond and sort it out.</p>
          <h2>Your rights</h2>
          <p>Dodo Payments sells you the app and handles the payment, so its buyer terms apply too. Nothing here limits the rights you have under the law where you live.</p>
        </div>
      </section>
    </Shell>
  );
}
