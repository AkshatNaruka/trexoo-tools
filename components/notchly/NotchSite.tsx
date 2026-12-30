"use client";

import { downloadUrlFor } from "@/lib/downloads";
import { NOTCHLY_CHECKOUT_HREF, NOTCHLY_PRICE } from "./catalog";
import { useEffect, useRef } from "react";
import "./island.css";
import {
  Ticker,
  FeaturesScene,
  AboutBento,
  UnderTheHood,
  FeatureAccordion,
  Skins,
  HowItWorks,
  FaqSection,
  Pricing,
  FinalCta,
  SiteFooter,
  WaitlistModal,
} from "./sections";
import { mountNotchEngine } from "./useNotchEngine";
import { mountNotchDrivers } from "./useNotchDrivers";

export default function NotchSite() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const stopEngine = mountNotchEngine(root);
    const stopDrivers = mountNotchDrivers(root);
    return () => {
      stopEngine();
      stopDrivers();
    };
  }, []);

  return (
    <div className="nb-root" data-theme="light" ref={rootRef}>
      <nav className="nb-nav" aria-label="Main" style={{ gap: "14px" }}>
        <a className="nav-logo" href="/" aria-label="Trexoo home">
          <span
            aria-hidden="true"
            style={{
              width: 22,
              height: 22,
              borderRadius: 6,
              background: "#ffffff",
              color: "#09090b",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 11,
              fontWeight: 900,
            }}
          >
            <img src="/trexoo-mark-black.svg" alt="" width={14} height={14} />
          </span>
          Trexoo
        </a>
        <a className="btn" href="/products">
          Catalog →
        </a>
      </nav>
      <div id="navGlow" aria-hidden="true">
        <span className="aura" />
      </div>

      <header id="top">
        <div className="wrap">
          <span className="eyebrow reveal">
            <svg viewBox="0 0 26 14" fill="currentColor" aria-hidden="true">
              <rect width="26" height="14" rx="7" />
              <circle cx="13" cy="7" r="2.4" fill="#fff" opacity=".9" />
            </svg>
            A Dynamic Island for your Mac • Free + Pro ({NOTCHLY_PRICE} once)
          </span>
          <h1 className="reveal">
            Your Mac&rsquo;s smallest part,
            <br />
            <span className="serif">now does the most.</span>
          </h1>
          <p className="sub reveal">
            Notchly turns the notch into a <strong>Dynamic Island-style hub</strong>: music, a
            file shelf, clipboard history, calendar and widgets. On Macs without a notch it runs as
            a floating bar at the top. <strong>Free essentials forever, or {NOTCHLY_PRICE} once for Pro.</strong>
          </p>
          <div className="cta-row reveal">
            <a className="btn" href={downloadUrlFor("notchly")} download>
              Download Free
            </a>
            <a className="btn ghost" href={NOTCHLY_CHECKOUT_HREF}>
              Buy Pro ({NOTCHLY_PRICE} once)
            </a>
          </div>
        </div>

        {/* original app screenshot — the real product, first */}
        <div className="hero-shot reveal">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/shots/notchly.webp"
            alt="Notchly macOS app screenshot"
            width={1600}
            height={1000}
          />
        </div>

        {/* scroll-driven MacBook demo */}
        <div className="mbp-track" id="mbpTrack">
          <div className="mbp-stage" id="mbpStage">
            <div className="mbp" id="demo">
              <div className="mbp-lid">
                <svg className="lid-frame" viewBox="0 0 1001 663" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
                  <path fillRule="evenodd" clipRule="evenodd" d="M970.5 4H30C15.6406 4 4 15.6406 4 30V661H996.5V30C996.5 15.6406 984.859 4 970.5 4ZM970.5 2H30C14.536 2 2 14.536 2 30L2 663H998.5V30C998.5 14.536 985.964 2 970.5 2Z" fill="#201F24" />
                  <path fillRule="evenodd" clipRule="evenodd" d="M1000.5 663H0V30C0 13.4315 13.4315 0 30 0H970.5C987.069 0 1000.5 13.4315 1000.5 30V663ZM970.5 2H30C14.536 2 2 14.536 2 30V661H998.5V30C998.5 14.536 985.964 2 970.5 2Z" fill="#7D7D7F" />
                  <path d="M970.5 2C985.964 2 998.5 14.536 998.5 30V663H2V30C2 14.536 14.536 2 30 2H970.5ZM30.5 18C22.768 18 16.5 24.268 16.5 32V646H983.5V32C983.5 24.268 977.232 18 969.5 18H30.5Z" fill="black" />
                  <path d="M559 20.5C559 18 562 18 563.5 18H436.5C438 18 441 18 441 20.5V30C441 34.4183 444.582 38 449 38H551C555.418 38 559 34.4183 559 30V20.5Z" fill="black" />
                  <circle cx="500" cy="24.09" r="3.779" fill="#0F0F0F" stroke="#151515" strokeWidth="0.2606" />
                  <circle cx="499.608" cy="25.003" r="0.912" fill="#16181E" />
                  <circle cx="499.608" cy="23.7" r="0.912" fill="#0A0B0D" />
                  <circle opacity="0.6" cx="499.999" cy="24.09" r="1.303" fill="#1F2531" />
                </svg>
                <div className="lid-screen">
                  <div className="screen-inner">
                    <canvas className="hero-canvas" id="hero-canvas" aria-hidden="true" />
                    <div className="menubar" aria-hidden="true">
                      <span>
                        <b style={{ fontWeight: 800 }}>Finder</b>&nbsp;&nbsp;File&nbsp;&nbsp;Edit&nbsp;&nbsp;View&nbsp;&nbsp;Go
                      </span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 9 }}>
                        <svg width="14" height="11" viewBox="0 0 16 12" fill="rgba(255,255,255,.92)" aria-hidden="true">
                          <path d="M8 9.6a1.6 1.6 0 1 1 0 3.2 1.6 1.6 0 0 1 0-3.2zM8 5.4c1.9 0 3.6.75 4.9 1.96l-1.4 1.45A5 5 0 0 0 8 7.4a5 5 0 0 0-3.5 1.4L3.1 7.36A6.9 6.9 0 0 1 8 5.4zM8 1.2c3 0 5.8 1.2 7.8 3.14l-1.4 1.44A9 9 0 0 0 8 3.2a9 9 0 0 0-6.4 2.6L.2 4.34A10.9 10.9 0 0 1 8 1.2z" />
                        </svg>
                        <svg width="20" height="10" viewBox="0 0 25 12" aria-hidden="true">
                          <rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="rgba(255,255,255,.5)" />
                          <rect x="2" y="2" width="15" height="8" rx="1.8" fill="rgba(255,255,255,.92)" />
                          <path d="M23 4v4c1.1-.2 1.8-1 1.8-2S24.1 4.2 23 4z" fill="rgba(255,255,255,.5)" />
                        </svg>
                        <span id="clock">9:41 AM</span>
                      </span>
                    </div>
                    <div
                      className="island"
                      id="island"
                      role="img"
                      aria-label="Animated preview of the Notchly island: scroll to change activities, click to expand"
                    >
                      <span className="camera" />
                      <div className="chipwrap" id="chipwrap">
                        <div className="flank" id="flankL" />
                        <div className="notchgap" />
                        <div className="flank" id="flankR" />
                      </div>
                      <div className="cardwrap" id="cardwrap" />
                    </div>
                    <div className="dock" id="dock" role="group" aria-label="Dock demo">
                      <button className="dicon run" data-app="finder" aria-label="Finder" type="button">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/nb/icons/finder.png" alt="" />
                      </button>
                      <button className="dicon run" data-app="notchly" aria-label="Notchly" type="button">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/icon-192.png" alt="" />
                      </button>
                      <button className="dicon" data-app="safari" aria-label="Safari" type="button">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/nb/icons/safari.png" alt="" />
                      </button>
                      <button className="dicon" data-app="facetime" aria-label="FaceTime" type="button">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/nb/icons/facetime.png" alt="" />
                      </button>
                      <button className="dicon" data-app="music" aria-label="Music" type="button">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/nb/icons/music.png" alt="" />
                      </button>
                      <button className="dicon" data-app="notes" aria-label="Notes" type="button">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src="/nb/icons/notes.png" alt="" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="stage-fill" aria-hidden="true" />
          </div>
        </div>

        <div className="dark-tag" id="darkTag">
          <div className="dark-tag-pin">
            <div className="dt-stack">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="dt-logo" id="dtLogo" src="/icon-512.png" width={76} height={76} alt="Notchly" />
              <p className="dark-tagline" id="darkTagline">
                Your Mac&rsquo;s tiniest display just became its most useful one.
              </p>
            </div>
            <div className="dt-light" id="dtLight" aria-hidden="true" />
            <div className="dt-white" id="dtWhite" aria-hidden="true" />
          </div>
        </div>
      </header>

      <main>
        <div className="feat-hold">
          <div className="feat-hold-pin">
            <Ticker />
            <FeaturesScene />
          </div>
          <div className="feat-hold-space" aria-hidden="true" />
        </div>

        <AboutBento />
        <UnderTheHood />
        <FeatureAccordion />
        <Skins />
        <HowItWorks />
        <FaqSection />
        <Pricing />
        <FinalCta />
      </main>

      <SiteFooter />
      <WaitlistModal />
    </div>
  );
}
