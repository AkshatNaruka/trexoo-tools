import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy | Trexoo",
  description: "What this shop and its apps know about you.",
  alternates: { canonical: `${SITE_URL}/privacy` }
};

export default function PrivacyPage() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <div className="st-doc">
          <h1>Privacy</h1>
          <p className="st-lead">How we deliver licenses and measure visits to the shop. Last changed on 30 December 2026.</p>
          <h2>In the apps</h2>
          <p>The apps do their work on your Mac. They have no accounts, no advertising and no tracking. Your files are not uploaded. Most apps check your key on your Mac. Notchly checks its key with Dodo Payments over the internet.</p>
          <h2>On this site</h2>
          <p>We use self-hosted Umami to count public page visits, referring sites and aggregate download clicks (including on product subdomains) without analytics cookies. We exclude checkout pages, omit query strings and form data, and respect Do Not Track and Global Privacy Control. Internal test visits can be tagged separately so they do not skew totals. The live demos run in your browser, so what you type or drop there stays with you. Our server keeps ordinary technical logs, as every web server does. The downloads come from GitHub, which sees your internet address when you download.</p>
          <h2>When you buy</h2>
          <p>We store your email address, the app you bought, the payment number and your key. We use them to send the key, to send it again if you lose it, and to sort out problems with a payment. We never see your card number.</p>
          <p>These companies help us, and each one gets only what it needs:</p>
          <ul>
            <li>Dodo Payments takes the payment and sends the receipt.</li>
            <li>Resend delivers our email to you.</li>
            <li>Supabase stores the order.</li>
          </ul>
          <h2>Your choices</h2>
          <p>Write to <a className="st-link" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> to see what we hold about you, or to have it corrected or deleted. If we delete your order, we cannot send your key again. Tax law may require Dodo Payments to keep its own record of the sale.</p>
        </div>
      </section>
    </Shell>
  );
}
