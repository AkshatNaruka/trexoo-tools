import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { FREE_TOOLS } from "@/lib/free-tools";
import { GUIDES } from "@/lib/guides";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Free tools in your browser | Trexoo",
  description: "Make a photo smaller than 50 KB, make a QR code that never expires, count working days and more. Free, without an account or an upload.",
  alternates: { canonical: `${SITE_URL}/free` }
};

export default function FreePage() {
  return (
    <Shell>
      <section className="st-in st-hero">
        <h1>Free tools in your browser</h1>
        <p className="st-lead">For when you need the answer once. No account, and nothing you enter is sent anywhere.</p>
      </section>
      <section className="st-in" style={{ paddingTop: 0 }}>
        <ul className="st-list">
          {FREE_TOOLS.map((t) => (
            <li key={t.slug}><a href={`/free/${t.slug}`}><img src={`/images/app-icons/${t.app}.webp`} alt="" width={56} height={56} loading="lazy" /><div><strong>{t.heading}</strong><span>{t.lead.split(". ")[0].replace(/\.$/, "")}.</span></div><b>Free</b></a></li>
          ))}
        </ul>
      </section>
      <section className="st-in">
        <h2>Guides</h2>
        <ul className="st-list plain">
          {GUIDES.map((g) => <li key={g.slug}><a href={`/guides/${g.slug}`}><img src={`/images/app-icons/${g.app}.webp`} alt="" width={56} height={56} loading="lazy" /><div><strong>{g.title}</strong></div></a></li>)}
        </ul>
      </section>
    </Shell>
  );
}
