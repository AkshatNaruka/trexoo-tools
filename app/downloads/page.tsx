import { Metadata } from "next";
import { Shell } from "@/components/store/Shell";
import { CopyLine, DownloadLink } from "@/components/store/Install";
import { curlCommandFor, DOWNLOADS, downloadUrlFor, SHA256SUMS_URL } from "@/lib/downloads";
import { NOTARISED, PRODUCTS, tryLabel, WARNING_FAQ } from "@/lib/products";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Download the Mac apps | Trexoo",
  description: "Direct downloads for every Trexoo Mac app, with checksums. No account and no email needed.",
  alternates: { canonical: `${SITE_URL}/downloads` }
};

export default function DownloadsPage() {
  const tools = PRODUCTS.filter((p) => !p.draft && DOWNLOADS[p.slug]);
  return (
    <Shell>
      <section className="st-in st-hero">
        <h1>Downloads</h1>
        <p className="st-lead">Trying and buying use the same file. When you have a key, paste it into the app you already have.</p>
      </section>
      <section className="st-in" style={{ paddingTop: 0 }}>
        <h2>Install with one line</h2>
        <p style={{ maxWidth: 700, marginBottom: 14 }}>Open Terminal, paste this line and press Return. It puts ImageShrink in your Applications folder, and macOS opens it without a warning. Change the last word for another app.</p>
        <div style={{ maxWidth: 820 }}><CopyLine text={curlCommandFor("imageshrink")} trackSlug="imageshrink" /></div>
        <p className="st-small" style={{ marginTop: 12 }}>It checks each file and never asks for your password. You can read <a className="st-link" href="/install.sh">the script</a> first. <a className="st-link" href={SHA256SUMS_URL}>Checksums of all files</a>.</p>
      </section>
      <section className="st-in" >
        <h2>Or download a file</h2>
        <p style={{ maxWidth: 760, marginBottom: 14 }}>Each app lists what it needs under its name (macOS version and Apple silicon or Intel). Not sure about your Mac? Open the Apple menu, choose About This Mac. The one-line installer also checks your macOS version and processor and stops with a clear message if the app cannot run, so nothing is half-installed.</p>
        <table className="st-table">
          <thead><tr><th scope="col">App</th><th scope="col">Before you buy</th><th scope="col"><span className="st-soft">File</span></th></tr></thead>
          <tbody>
            {tools.map((p) => {
              const { dmg, zip } = DOWNLOADS[p.slug];
              return (
                <tr key={p.slug}>
                  <td>
                    <a className="st-row" style={{ gap: 12, flexWrap: "nowrap", fontWeight: 600 }} href={`/${p.slug}`}><img src={`/images/app-icons/${p.slug}.webp`} alt="" width={36} height={36} loading="lazy" />{p.name}</a>
                    <span className="st-soft" style={{ display: "block", marginLeft: 48, fontSize: "0.82rem" }}>{p.copy?.os ?? "macOS 14 or later"}</span>
                  </td>
                  <td className="st-soft">{tryLabel(p).replace(/^./, (c) => c.toUpperCase())}</td>
                  <td><DownloadLink className="st-link" href={downloadUrlFor(p.slug)} slug={p.slug} method={(dmg ?? zip).file.toLowerCase().endsWith(".dmg") ? "dmg" : "zip"}>Download<span className="st-soft"> {(dmg ?? zip).file.split(".").pop()!.toUpperCase()}</span></DownloadLink></td>
                </tr>
              );
            })}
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
