"use client";

import React, { useState } from "react";
import { craftProductPrice } from "@/lib/craft-catalog";
import "./minimal-craft.css";

const NOTCHLY_CATALOG_PRICE = craftProductPrice("notchly");

export interface SceneItem {
  tag: string;
  eyebrow: string;
  title: string;
  detail: string;
  badge: string;
  preview: React.ReactNode;
}

export interface AccordionItem {
  label: string;
  eyebrow: string;
  titleMain: string;
  titleSerif: string;
  desc: string;
  preview: React.ReactNode;
  gradient?: string;
}

export interface CraftPageConfig {
  slug: string;
  name: string;
  glyph: string;
  price: string;
  downloadUrl: string;
  /** Secondary free download (zipped .app bundle). */
  downloadAltUrl?: string;
  /** One-line installer command shown under the hero CTAs. */
  terminalCommand?: string;
  /** Replaces "Free download, no account required." for apps with a trial. */
  downloadNote?: string;
  defaultTheme?: "light" | "dark";
  themeVars: React.CSSProperties;
  eyebrow: string;
  heroTitleMain: string;
  heroTitleSerif: string;
  heroSub: string;
  heroNote: string;
  menubarLeft: string[];
  menubarStatus: string;
  windowTitle: string;
  windowBadge: string;
  heroStage: React.ReactNode;
  statementMain: string;
  statementSerif: string;
  statementDim: string;
  ticker: string[];
  sceneEyebrow: string;
  sceneTitleMain: string;
  sceneTitleSerif: string;
  sceneSub: string;
  scenes: SceneItem[];
  ambientPill: string;
  ambientTitle: string;
  ambientSub: string;
  ambientPrivacy: string;
  aboutIntroMain: string;
  aboutIntroSerif: string;
  aboutIntroTail: string;
  bentoDarkTitle: string;
  bentoDarkMuted: string;
  bentoToggleLabel: string;
  bentoTogglePillOff: string;
  bentoTogglePillOn: string;
  bentoGlassLabel: string;
  bentoStatBig: string;
  bentoStatTitle: string;
  bentoStatDesc: string;
  bentoRows: { label: string; dots: number; val: string }[];
  bentoTiles: { icon: string; label: string; hot?: boolean }[];
  bentoNumBig: string;
  bentoNumTitle: string;
  bentoNumDesc: string;
  specs: { v: string; u?: string; l: string }[];
  accordion: [AccordionItem, AccordionItem, AccordionItem];
  stepsHeadMain: string;
  stepsHeadSerif: string;
  steps: { num: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  priceDesc: string;
  priceFeats: string[];
  finalTitleMain: string;
  finalTitleSerif: string;
  finalGradient?: string;
  footerEyebrow: string;
  footerStatementMain: string;
  footerStatementDim: string;
  footerStatementTail: string;
  siblingLinks: { name: string; slug: string; price: string }[];
}

const CHK = (
  <svg
    width="19"
    height="19"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#86868b"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{ flexShrink: 0 }}
  >
    <circle cx="12" cy="12" r="9.25" />
    <path d="M8.2 12.35l2.55 2.55L15.9 9.5" />
  </svg>
);

export function CraftPageShell({ cfg }: { cfg: CraftPageConfig }) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [bentoToggle, setBentoToggle] = useState(true);
  const [accIdx, setAccIdx] = useState(0);

  const activeScene = cfg.scenes[sceneIdx] ?? cfg.scenes[0];

  return (
    <div
      className="tc-root"
      data-theme={cfg.defaultTheme ?? "light"}
      style={cfg.themeVars}
      id="top"
    >
      {/* Floating Center Pill Nav */}
      <div className="tc-nav-holder">
        <nav className="tc-nav" aria-label="Trexoo Navigation">
          <a href="/" className="tc-nav-logo">
            <span
              className="tc-nav-glyph"
              style={{ background: "#ffffff", color: "#09090b" }}
            >
              <img src="/trexoo-mark-black.svg" alt="" width={14} height={14} />
            </span>
            <span>Trexoo</span>
          </a>
          <div className="tc-nav-end">
            <a href="/products" className="tc-nav-cta">
              Catalog →
            </a>
          </div>
        </nav>
      </div>

      {/* Hero + Bespoke Interactive macOS Screen Stage */}
      <header className="tc-hero">
        <div className="tc-wrap">
          <div className="tc-eyebrow">
            <span className="tc-eyebrow-dot" />
            <span>{cfg.eyebrow}</span>
          </div>
          <h1>
            {cfg.heroTitleMain}
            <br />
            <span className="tc-serif">{cfg.heroTitleSerif}</span>
          </h1>
          <p className="tc-hero-sub">{cfg.heroSub}</p>
          <div className="tc-cta-row">
            <a className="tc-btn" href={`/checkout?product=${cfg.slug}`}>
              Get {cfg.name} &middot; {cfg.price}
            </a>
            <a className="tc-btn ghost" href={cfg.downloadUrl} download>
              Download for macOS
            </a>
          </div>
          {(cfg.downloadAltUrl || cfg.terminalCommand) && (
            <p className="tc-dl-alt">
              {cfg.downloadNote ?? "Free download, no account required."}
              {cfg.downloadAltUrl && (
                <>
                  {" "}
                  <a href={cfg.downloadAltUrl} download>
                    Prefer a .zip?
                  </a>
                </>
              )}
              {cfg.terminalCommand && (
                <code>{cfg.terminalCommand}</code>
              )}
            </p>
          )}
          <p className="tc-hero-note">{cfg.heroNote}</p>
        </div>

        {/* Hero stage: a custom product visual when given, otherwise the real app screenshot. */}
        <div className="tc-shot-wrap">
          <div className="tc-shot-frame">
            {cfg.heroStage ?? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={`/images/tools/${cfg.slug}.webp`}
                alt={`${cfg.name} macOS app screenshot`}
                width={1600}
                height={1000}
              />
            )}
          </div>
        </div>
      </header>

      {/* Full-Viewport Dark Statement Interlude */}
      <div className="tc-statement">
        <div className="tc-wrap">
          <p>
            {cfg.statementMain}{" "}
            <span className="tc-serif">{cfg.statementSerif}</span>{" "}
            <span className="tc-dim">{cfg.statementDim}</span>
          </p>
        </div>
      </div>

      {/* Minimal Capability Ticker */}
      <div className="tc-ticker" aria-hidden="true">
        <div className="tc-ticker-track">
          {cfg.ticker.map((t) => (
            <span key={t} className="tc-ticker-item">
              {t} <b>&middot;</b>
            </span>
          ))}
        </div>
      </div>

      {/* Interactive 2-Column Feature Scene */}
      <section className="tc-section" id="features">
        <div className="tc-wrap">
          <div className="tc-sec-head">
            <div className="tc-sec-eyebrow">{cfg.sceneEyebrow}</div>
            <h2>
              {cfg.sceneTitleMain}
              <br />
              <span className="tc-serif">{cfg.sceneTitleSerif}</span>
            </h2>
            <p className="tc-sec-sub">{cfg.sceneSub}</p>
          </div>

          <div className="tc-feat-row">
            <div className="tc-scene-screen">
              <div className="tc-scene-card">
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: 14,
                  }}
                >
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "var(--brand)",
                    }}
                  >
                    {activeScene.eyebrow}
                  </span>
                  <span
                    style={{
                      fontSize: 11.5,
                      fontWeight: 600,
                      padding: "3px 10px",
                      borderRadius: 99,
                      background: "rgba(255,255,255,0.08)",
                      color: "rgba(255,255,255,0.86)",
                    }}
                  >
                    {activeScene.badge}
                  </span>
                </div>
                <h3
                  style={{
                    fontSize: 22,
                    fontWeight: 700,
                    letterSpacing: "-0.02em",
                    marginBottom: 8,
                  }}
                >
                  {activeScene.title}
                </h3>
                <p
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,0.7)",
                    lineHeight: 1.55,
                    marginBottom: 18,
                  }}
                >
                  {activeScene.detail}
                </p>
                {activeScene.preview}
              </div>

              <div className="tc-scene-tags">
                {cfg.scenes.map((s, idx) => (
                  <button
                    key={s.tag}
                    type="button"
                    className={`tc-scene-tag${sceneIdx === idx ? " on" : ""}`}
                    onClick={() => setSceneIdx(idx)}
                  >
                    {s.tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="tc-ambient">
              <div className="tc-amb-pill">
                <span className="tc-eyebrow-dot" />
                <span>{cfg.ambientPill}</span>
              </div>
              <div>
                <h3>{cfg.ambientTitle}</h3>
                <p className="tc-amb-sub">{cfg.ambientSub}</p>
              </div>
              <div className="tc-amb-priv">
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  style={{ flexShrink: 0 }}
                >
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                </svg>
                <span>{cfg.ambientPrivacy}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Asymmetric 7-Card Bento */}
      <section className="tc-section" id="about">
        <div className="tc-wrap">
          <div className="tc-about-head">
            <div className="tc-sec-eyebrow">About {cfg.name}</div>
            <p className="tc-about-intro">
              {cfg.aboutIntroMain}{" "}
              <span className="tc-serif">{cfg.aboutIntroSerif}</span>{" "}
              {cfg.aboutIntroTail}
            </p>
          </div>

          <div className="tc-bento">
            <div className="tc-acard tc-adark">
              <span className="tc-nav-glyph" style={{ width: 28, height: 28, borderRadius: 8 }}>
                {cfg.glyph}
              </span>
              <p className="tc-ahead">
                {cfg.bentoDarkTitle} <span>{cfg.bentoDarkMuted}</span>
              </p>
              <div className="tc-ademo">
                <div className={`tc-apill${bentoToggle ? " on" : ""}`}>
                  <span className="tc-eyebrow-dot" />
                  <span>{bentoToggle ? cfg.bentoTogglePillOn : cfg.bentoTogglePillOff}</span>
                </div>
                <div
                  className="tc-atoggle"
                  role="switch"
                  aria-checked={bentoToggle}
                  tabIndex={0}
                  onClick={() => setBentoToggle(!bentoToggle)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setBentoToggle(!bentoToggle);
                    }
                  }}
                >
                  <span className={`tc-knob${bentoToggle ? " on" : ""}`} />
                  <span>{cfg.bentoToggleLabel}</span>
                </div>
              </div>
            </div>

            <div className="tc-acard tc-amock">
              <div className="tc-amock-screen">
                <span className="tc-aglass">{cfg.bentoGlassLabel}</span>
              </div>
            </div>

            <div className="tc-acard">
              <div className="tc-abig">{cfg.bentoStatBig}</div>
              <div className="tc-astat-h">{cfg.bentoStatTitle}</div>
              <p className="tc-astat-p">{cfg.bentoStatDesc}</p>
              <div className="tc-arows">
                {cfg.bentoRows.map((r) => (
                  <div className="tc-arow" key={r.label}>
                    <span>{r.label}</span>
                    <span className="tc-adots">
                      {Array.from({ length: r.dots }).map((_, i) => (
                        <i key={i} />
                      ))}
                    </span>
                    <b>{r.val}</b>
                  </div>
                ))}
              </div>
            </div>

            <div className="tc-atiles">
              {cfg.bentoTiles.map((tile) => (
                <a
                  href="#features"
                  key={tile.label}
                  className={`tc-atile${tile.hot ? " hot" : ""}`}
                >
                  <span style={{ fontSize: 18 }}>{tile.icon}</span>
                  <span>{tile.label}</span>
                </a>
              ))}
            </div>

            <div className="tc-acard tc-ared">
              <div className="tc-abig">$0</div>
              <h4>A month. Forever.</h4>
              <p>
                No subscription. One-time standalone purchase ({cfg.price}) with zero bundle
                packs and zero recurring fees.
              </p>
            </div>

            <div className="tc-acard tc-anum">
              <div className="tc-abig">{cfg.bentoNumBig}</div>
              <h4>{cfg.bentoNumTitle}</h4>
              <p>{cfg.bentoNumDesc}</p>
            </div>

            <div className="tc-acard tc-anum hot">
              <div className="tc-abig">1&times;</div>
              <h4>One purchase</h4>
              <p>
                Buy {cfg.name} once and it&rsquo;s yours for good. Every future update included.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Under The Hood — Numbers, not adjectives */}
      <section className="tc-section" id="specs">
        <div className="tc-wrap">
          <div className="tc-sec-head">
            <div className="tc-sec-eyebrow">Under the hood</div>
            <h2>
              Numbers,
              <br />
              <span className="tc-serif">not adjectives.</span>
            </h2>
          </div>
          <div className="tc-spec-grid">
            {cfg.specs.map((s, i) => (
              <div className={`tc-spec${i === 0 ? " hotline" : ""}`} key={s.l}>
                <div className="tc-sv">
                  {s.v}
                  {s.u ? <small>{s.u}</small> : null}
                </div>
                <p className="tc-sl">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3-Card Expanding Showcase */}
      <section className="tc-section" id="showcase">
        <div className="tc-wrap">
          <div className="tc-acc" role="region" aria-label={`${cfg.name} Highlights`}>
            {cfg.accordion.map((item, idx) => {
              const isActive = accIdx === idx;
              return (
                <article
                  key={item.label}
                  className={`tc-acc-card ${isActive ? "active" : "collapsed"}`}
                  style={item.gradient ? { background: item.gradient } : undefined}
                  role="button"
                  tabIndex={0}
                  aria-expanded={isActive}
                  onClick={() => setAccIdx(idx)}
                  onMouseEnter={() => setAccIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setAccIdx(idx);
                    }
                  }}
                >
                  <div className="tc-acc-preview">{item.preview}</div>
                  <div className="tc-acc-body">
                    <div className="tc-acc-eyebrow">{item.eyebrow}</div>
                    <h3>
                      {item.titleMain}
                      <br />
                      <span className="tc-serif">{item.titleSerif}</span>
                    </h3>
                    <p>{item.desc}</p>
                  </div>
                  <div className="tc-acc-label" aria-hidden="true">
                    {item.label}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works (01. 02. 03. 04.) */}
      <section className="tc-section" id="how">
        <div className="tc-wrap">
          <div className="tc-steps-grid">
            <div className="tc-steps-head">
              <div className="tc-sec-eyebrow">How it works</div>
              <h2>
                {cfg.stepsHeadMain}
                <br />
                <span className="tc-serif">{cfg.stepsHeadSerif}</span>
              </h2>
            </div>
            <ol className="tc-steps">
              {cfg.steps.map((st) => (
                <li className="tc-step" key={st.num}>
                  <span className="tc-step-num">{st.num}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="tc-section" id="faq">
        <div className="tc-wrap">
          <div className="tc-sec-head">
            <div className="tc-sec-eyebrow">FAQ</div>
            <h2>
              Straight <span className="tc-serif">answers.</span>
            </h2>
          </div>
          <div className="tc-faq">
            {cfg.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <div className="tc-faq-a">{f.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Standalone Pricing Card */}
      <section className="tc-pricing-sec" id="pricing">
        <div className="tc-wrap">
          <div className="tc-sec-head">
            <div className="tc-sec-eyebrow">Standalone Pricing</div>
            <h2>
              Pay once.
              <br />
              <span className="tc-serif">Own it always.</span>
            </h2>
          </div>
          <div className="tc-price-card">
            <div className="tc-price-head">
              <span className="tc-price-plan">Lifetime Standalone License</span>
              <div className="tc-price-line">
                <span className="tc-price-now">{cfg.price}</span>
                <span className="tc-price-per">one-time</span>
              </div>
              <p className="tc-price-desc">{cfg.priceDesc}</p>
              <a className="tc-price-cta" href={`/checkout?product=${cfg.slug}`}>
                Get {cfg.name} &middot; {cfg.price}
              </a>
            </div>
            <ul className="tc-price-feats">
              {cfg.priceFeats.map((feat) => (
                <li key={feat}>
                  {CHK}
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
            <p className="tc-price-fine">
              One-time standalone purchase, updates included &middot; Zero bundles, zero subscriptions
            </p>
          </div>
        </div>
      </section>

      {/* Final Atmospheric CTA */}
      <div
        className="tc-final"
        style={cfg.finalGradient ? { background: cfg.finalGradient } : undefined}
      >
        <div className="tc-wrap">
          <h2>
            {cfg.finalTitleMain}
            <br />
            <span className="tc-serif">{cfg.finalTitleSerif}</span>
          </h2>
          <div className="tc-cta-row" style={{ marginTop: 30 }}>
            <a className="tc-btn" href={`/checkout?product=${cfg.slug}`}>
              Get {cfg.name} &middot; {cfg.price}
            </a>
            <a className="tc-btn ghost" href={cfg.downloadUrl} download>
              Download for macOS
            </a>
          </div>
          {cfg.downloadAltUrl && (
            <p className="tc-dl-alt" style={{ marginTop: 18 }}>
              Or grab the <a href={cfg.downloadAltUrl} download>.zip bundle</a>.
            </p>
          )}
        </div>
      </div>

      {/* Editorial Footer */}
      <footer className="tc-footer">
        <div className="tc-wrap">
          <div className="tc-foot-top">
            <a href="#top" className="tc-nav-logo" style={{ fontSize: 20 }}>
              <span className="tc-nav-glyph" style={{ width: 28, height: 28, borderRadius: 8 }}>
                {cfg.glyph}
              </span>
              <span>{cfg.name}</span>
            </a>
            <div>
              <span
                style={{
                  display: "block",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: "rgba(255,255,255,0.45)",
                  marginBottom: 8,
                }}
              >
                {cfg.footerEyebrow}
              </span>
              <p
                style={{
                  fontSize: "clamp(20px, 2.2vw, 26px)",
                  fontWeight: 650,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.35,
                }}
              >
                {cfg.footerStatementMain}{" "}
                <span style={{ color: "rgba(255,255,255,0.42)" }}>
                  {cfg.footerStatementDim}
                </span>{" "}
                {cfg.footerStatementTail}
              </p>
            </div>
          </div>

          <div className="tc-foot-mid">
            <div>
              <span
                style={{
                  display: "block",
                  fontSize: 12,
                  color: "rgba(255,255,255,0.45)",
                  marginBottom: 8,
                }}
              >
                Part of the Trexoo Standalone Suite
              </span>
              <a
                href="/products"
                style={{
                  fontSize: 18,
                  fontWeight: 650,
                  color: "#fff",
                }}
              >
                Explore all 13 Tools &rarr;
              </a>
            </div>

            <div className="tc-foot-cols">
              <div>
                <h4>{cfg.name}</h4>
                <ul>
                  <li>
                    <a href="#features">Features</a>
                  </li>
                  <li>
                    <a href="#about">Craft</a>
                  </li>
                  <li>
                    <a href="#specs">Specs</a>
                  </li>
                  <li>
                    <a href="#pricing">Pricing ({cfg.price})</a>
                  </li>
                  <li>
                    <a href={cfg.downloadUrl} download>
                      Download
                    </a>
                  </li>
                  {cfg.downloadAltUrl && (
                    <li>
                      <a href={cfg.downloadAltUrl} download>
                        Download .zip
                      </a>
                    </li>
                  )}
                  <li>
                    <a href="/downloads">All free downloads</a>
                  </li>
                </ul>
              </div>
              <div>
                <h4>Sibling Tools</h4>
                <ul>
                  {cfg.siblingLinks.map((sib) => (
                    <li key={sib.slug}>
                      <a href={`/${sib.slug}`}>
                        {sib.name} ({sib.price})
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4>Purchase</h4>
                <ul>
                  <li>
                    <a href={`/checkout?product=${cfg.slug}`}>Buy License ({cfg.price})</a>
                  </li>
                  <li>
                    <a href="/notchly">Notchly ({NOTCHLY_CATALOG_PRICE})</a>
                  </li>
                  <li>
                    <a href="/products">All 13 Tools</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="tc-foot-bottom">
            <span>
              &copy; {new Date().getFullYear()} {cfg.name} &middot; Trexoo Standalone macOS Utilities
            </span>
            <span>One-time standalone purchase &middot; No subscriptions &middot; No bundles</span>
          </div>
        </div>
        <div className="tc-wordmark" aria-hidden="true">
          {cfg.name}
        </div>
      </footer>
    </div>
  );
}
