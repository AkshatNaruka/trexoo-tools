import { Metadata } from "next";
import Link from "next/link";
import { PRODUCTS } from "@/lib/products";
import {
  DOWNLOADS,
  RELEASE_PAGE,
  SHA256SUMS_URL,
  INSTALL_SCRIPT_URL,
  assetUrl,
} from "@/lib/downloads";

export const metadata: Metadata = {
  title: "Free Downloads — Every Trexoo Mac App | Trexoo",
  description:
    "Download any Trexoo macOS app directly. DMG installers and zipped app bundles, one-line curl installer, SHA-256 checksums. No account, no email gate.",
  alternates: { canonical: "https://mac.everytools.top/downloads" },
};

const tools = PRODUCTS.filter((product) => DOWNLOADS[product.slug]);

export default function DownloadsPage() {
  return (
    <main style={{ background: "#07090e", color: "#f2f4f8", minHeight: "100vh" }}>
      <style>{`
        .dl-wrap { max-width: 1080px; margin: 0 auto; padding: 96px 24px 120px; }
        .dl-eyebrow { font-family: var(--font-mono, ui-monospace); font-size: 12px; letter-spacing: 0.14em; text-transform: uppercase; color: #9be15d; }
        .dl-h1 { font-size: clamp(34px, 6vw, 62px); line-height: 1.02; letter-spacing: -0.035em; font-weight: 700; margin: 18px 0 14px; }
        .dl-sub { max-width: 56ch; font-size: 17px; line-height: 1.6; color: #a8b0bd; }
        .dl-curl { margin-top: 34px; background: #0d1117; border: 1px solid #1e2530; border-radius: 14px; padding: 18px 20px; }
        .dl-curl-label { font-family: var(--font-mono, ui-monospace); font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #6f7a89; margin-bottom: 10px; }
        .dl-curl code { display: block; font-family: var(--font-mono, ui-monospace); font-size: 13px; color: #d7e5ff; overflow-x: auto; white-space: nowrap; padding-bottom: 2px; }
        .dl-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 14px; margin-top: 44px; }
        .dl-card { background: #0b0e14; border: 1px solid #1a2029; border-radius: 16px; padding: 20px; display: flex; flex-direction: column; gap: 12px; }
        .dl-card-head { display: flex; align-items: baseline; justify-content: space-between; gap: 10px; }
        .dl-name { font-size: 17px; font-weight: 650; letter-spacing: -0.01em; }
        .dl-price { font-family: var(--font-mono, ui-monospace); font-size: 12px; color: #7f8a99; }
        .dl-hook { font-size: 13px; line-height: 1.5; color: #98a2b1; margin: 0; }
        .dl-btns { display: flex; flex-wrap: wrap; gap: 8px; margin-top: auto; padding-top: 6px; }
        .dl-btn { appearance: none; text-decoration: none; font-size: 13px; font-weight: 600; padding: 8px 14px; border-radius: 999px; background: #f2f4f8; color: #07090e; border: 1px solid #f2f4f8; }
        .dl-btn.ghost { background: transparent; color: #d7dee9; border-color: #2a323d; }
        .dl-sha { font-family: var(--font-mono, ui-monospace); font-size: 10.5px; color: #5d6877; word-break: break-all; }
        .dl-foot { margin-top: 46px; display: flex; flex-wrap: wrap; gap: 18px; align-items: center; font-size: 13px; color: #8b95a4; }
        .dl-foot a { color: #c9d4e3; }
        .dl-note { margin-top: 30px; border-top: 1px solid #171d25; padding-top: 22px; font-size: 13px; line-height: 1.7; color: #7f8a99; max-width: 72ch; }
        .dl-note code { font-family: var(--font-mono, ui-monospace); color: #b9c7da; }
        @media (max-width: 560px) { .dl-wrap { padding: 64px 18px 96px; } }
      `}</style>

      <div className="dl-wrap">
        <p className="dl-eyebrow">Direct downloads</p>
        <h1 className="dl-h1">Every Mac app, one click away.</h1>
        <p className="dl-sub">
          DMG installers and zipped app bundles, hosted on the public release page. No account, no
          email gate, no bundled installer. Licensing is handled inside each app.
        </p>

        <div className="dl-curl">
          <div className="dl-curl-label">Install from Terminal</div>
          <code>{`curl -fsSL ${INSTALL_SCRIPT_URL} | bash -s spaceex`}</code>
        </div>

        <div className="dl-grid">
          {tools.map((product) => {
            const files = DOWNLOADS[product.slug];
            return (
              <article className="dl-card" key={product.slug}>
                <div className="dl-card-head">
                  <span className="dl-name">{product.name}</span>
                  <span className="dl-price">${product.priceUSD}</span>
                </div>
                <p className="dl-hook">{product.tagline}</p>
                <div className="dl-btns">
                  {files.dmg && (
                    <a className="dl-btn" href={assetUrl(files.dmg.file)} download>
                      Download .dmg
                    </a>
                  )}
                  <a className="dl-btn ghost" href={assetUrl(files.zip.file)} download>
                    .zip
                  </a>
                  <Link className="dl-btn ghost" href={`/${product.slug}`}>
                    Details
                  </Link>
                </div>
                <p className="dl-sha">sha256 {(files.dmg ?? files.zip).sha256.slice(0, 32)}…</p>
              </article>
            );
          })}
        </div>

        <div className="dl-foot">
          <a href={RELEASE_PAGE} target="_blank" rel="noreferrer">
            All release assets →
          </a>
          <a href={SHA256SUMS_URL} target="_blank" rel="noreferrer">
            SHA256SUMS.txt
          </a>
          <a href={INSTALL_SCRIPT_URL} target="_blank" rel="noreferrer">
            install.sh
          </a>
        </div>

        <p className="dl-note">
          macOS 14 or newer, Apple Silicon and Intel. If Gatekeeper blocks the first launch, open
          System Settings → Privacy &amp; Security and choose Open Anyway, or strip the quarantine
          flag yourself: <code>xattr -cr /Applications/SpaceEX.app</code>. The curl installer already
          does this for you.
        </p>
      </div>
    </main>
  );
}
