import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { CopyLine, DownloadLink } from "@/components/store/Install";
import { curlCommandFor, DOWNLOADS, downloadUrlFor, SHA256SUMS_URL } from "@/lib/downloads";
import { formatUSD, NOTARISED, PRODUCTS, tryLabel, WARNING_FAQ } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Download the Mac apps | Trexoo",
  description: "Direct downloads for Trexoo's free-tier Mac apps, with checksums, and purchase info for one-time apps.",
  alternates: { canonical: `${SITE_URL}/downloads` }
};

export default function DownloadsPage() {
  const freeProTools = PRODUCTS.filter((p) => !p.draft && p.accessModel === "free-pro" && DOWNLOADS[p.slug]);
  const paidOnlyTools = PRODUCTS.filter((p) => !p.draft && p.accessModel === "paid-only");
  return (
    <Shell>
      <section className="st-in st-hero">
        <h1>Downloads</h1>
        <p className="st-lead">Free + Pro apps download right here and use the same file after you buy a Pro key. One-time purchase apps give you a personal download link and installer after checkout.</p>
      </section>
      <section className="st-in" style={{ paddingTop: 0 }}>
        <h2>Install a free-tier app with one line</h2>
        <p style={{ maxWidth: 700, marginBottom: 14 }}>Open Terminal, paste this line and press Return. It puts ImageShrink in your Applications folder, and macOS opens it without a warning. Change the last word to notchly, spaceex, qrforge, jsonlens or textdiff.</p>
        <div style={{ maxWidth: 820 }}><CopyLine text={curlCommandFor("imageshrink")} trackSlug="imageshrink" /></div>
        <p className="st-small" style={{ marginTop: 12 }}>It checks each file and never asks for your password. You can read <a className="st-link" href="/install.sh">the script</a> first. <a className="st-link" href={SHA256SUMS_URL}>Checksums of all files</a>.</p>
      </section>
      <section className="st-in">
        <h2>Free + Pro apps</h2>
        <p style={{ maxWidth: 760, marginBottom: 14 }}>Download and use the free features as long as you like. Paste an offline Pro key into the same app if you upgrade. Each app lists its macOS and processor requirement under its name.</p>
        <table className="st-table">
          <thead><tr><th scope="col">App</th><th scope="col">Model</th><th scope="col"><span className="st-soft">File</span></th></tr></thead>
          <tbody>
            {freeProTools.map((p) => {
              const { dmg, zip } = DOWNLOADS[p.slug];
              return (
                <tr key={p.slug}>
                  <td>
                    <a className="st-row" style={{ gap: 12, flexWrap: "nowrap", fontWeight: 600 }} href={`/${p.slug}`}><img src={`/images/app-icons/${p.slug}.webp`} alt="" width={36} height={36} loading="lazy" />{p.name}</a>
                    <span className="st-soft" style={{ display: "block", marginLeft: 48, fontSize: "0.82rem" }}>{p.copy?.os ?? "macOS 13 or later, Apple silicon or Intel"}</span>
                  </td>
                  <td className="st-soft">{tryLabel(p).replace(/^./, (c) => c.toUpperCase())} · Pro {formatUSD(p.priceUSD)}</td>
                  <td><DownloadLink className="st-link" href={downloadUrlFor(p.slug)} slug={p.slug} method={(dmg ?? zip).file.toLowerCase().endsWith(".dmg") ? "dmg" : "zip"}>Download<span className="st-soft"> {(dmg ?? zip).file.split(".").pop()!.toUpperCase()}</span></DownloadLink></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>
      <section className="st-in">
        <h2>One-time purchase apps</h2>
        <p style={{ maxWidth: 760, marginBottom: 14 }}>These apps have no free download or trial. After payment you get your personal download link, one-line installer and offline license key immediately and by email. Already bought one? <a className="st-link" href="/support#lost-key">Resend your keys and download links</a>.</p>
        <table className="st-table">
          <thead><tr><th scope="col">App</th><th scope="col">Price</th><th scope="col"><span className="st-soft">Get it</span></th></tr></thead>
          <tbody>
            {paidOnlyTools.map((p) => (
              <tr key={p.slug}>
                <td>
                  <a className="st-row" style={{ gap: 12, flexWrap: "nowrap", fontWeight: 600 }} href={`/${p.slug}`}>{!p.includes && <img src={`/images/app-icons/${p.slug}.webp`} alt="" width={36} height={36} loading="lazy" />}{p.name}</a>
                  <span className="st-soft" style={{ display: "block", marginLeft: p.includes ? 0 : 48, fontSize: "0.82rem" }}>{p.copy?.os ?? "macOS 13 or later, Apple silicon or Intel"}</span>
                </td>
                <td className="st-soft">{formatUSD(p.priceUSD)} once</td>
                <td><a className="st-link" href={`/${p.slug}#buy`}>Buy once</a></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {!NOTARISED && (
        <section className="st-in" id="warning">
          <h2>{WARNING_FAQ.question}</h2>
          <p style={{ maxWidth: 700 }}>{WARNING_FAQ.answer}</p>
        </section>
      )}
    </Shell>
  );
}
