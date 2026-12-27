import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms | Trexoo",
  description: "What you get when you buy a Trexoo app, in plain words.",
  alternates: { canonical: `${SITE_URL}/terms` }
};

export default function TermsPage() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <div className="st-doc">
          <h1>Terms</h1>
          <p className="st-lead">What you get, and what we ask of you. Last changed on 28 December 2026.</p>
          <h2>Who you buy from</h2>
          <p>The apps are made by Akshat Naruka in India under the name Trexoo. Dodo Payments sells them to you as the merchant of record. It takes the payment, adds tax where required and sends the receipt.</p>
          <h2>What a key covers</h2>
          <ul>
            <li>One key is for one person, on every Mac that person owns or uses, at home and at work.</li>
            <li>It does not expire, and updates to the app are included.</li>
            <li>A company needs one key for each person who uses the app.</li>
          </ul>
          <h2>What we ask</h2>
          <ul>
            <li>Do not share, publish or resell your key.</li>
            <li>Do not sell copies of the app or remove its license check.</li>
          </ul>
          <h2>Free trials</h2>
          <p>Apps with a trial work fully for 7 days from the first time you open them. After that they need a key. In SpaceEX, scanning and looking stay free, and a key is needed to move things to the Trash.</p>
          <h2>Refunds</h2>
          <p>All sales are final. Try an app for free before you buy it. <a className="st-link" href="/refund">Refunds</a> says what we do if something is wrong with your order.</p>
          <h2>If something goes wrong</h2>
          <p>We test the apps, but no software is free of faults. Keep copies of files that matter to you. As far as the law allows, we are not responsible for lost data or lost income, and the most we can owe you is what you paid for the app. The law where you live may give you more rights than this, and those always apply.</p>
          <h2>Changes and questions</h2>
          <p>If these terms change, the terms from the day you bought still apply to your purchase. Questions go to <a className="st-link" href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.</p>
        </div>
      </section>
    </Shell>
  );
}
