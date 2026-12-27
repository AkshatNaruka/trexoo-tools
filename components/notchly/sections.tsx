/* Presentational sections for the Notchly island homepage.
   Interactive behavior is wired in NotchSite.tsx via element ids/data attrs. */

import { downloadUrlFor } from "@/lib/downloads";
import { NOTCHLY_CHECKOUT_HREF, NOTCHLY_PRICE, PORTPILOT_PRICE } from "./catalog";

const APPLE_DL =
  "M12 3v12M8.5 6.5 12 3l3.5 3.5M7.5 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1.5";

export function Ticker() {
  const items = [
    "One-time purchase",
    "Native Swift",
    "Floating island mode",
    "Clipboard Tray",
    "Calendar join",
    "AirPods battery",
    "12 modules",
  ];
  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track" id="tickerTrack">
        {items.map((t) => (
          <span key={t}>
            {t} <b>·</b>
          </span>
        ))}
      </div>
    </div>
  );
}

export function FeaturesScene() {
  return (
    <section id="features">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">Everything, at a glance</div>
          <h2>
            One glance up,
            <br />
            <span className="serif">and it&rsquo;s there.</span>
          </h2>
          <p className="sec-sub">
            Music, calendar, the Tray, timers, meetings: one island becomes whatever matters,
            then gets out of the way.
          </p>
        </div>
        <div className="feat-row">
          <div className="scene-screen reveal">
            <div className="island bloop st-media" id="sceneIsland" aria-hidden="true">
              <span className="camera" />
              <div className="scbody" />
            </div>
            <div className="scene-tags">
              <span data-group="music" className="on">
                Music
              </span>
              <span data-group="meetings">Calls</span>
              <span data-group="apps">Apps</span>
              <span data-group="system">System</span>
            </div>
          </div>
          <div className="ambient reveal">
            <div className="island bloop asnotch" id="burstIsland" aria-hidden="true">
              <span className="camera" />
              <div className="scbody" />
            </div>
            <div className="amb-mid">
              <h3>And dozens of micro-moments, handled silently.</h3>
              <p className="amb-sub">Appears. Done. Gone.</p>
            </div>
            <div className="amb-pills" aria-hidden="true">
              <span className="kbd">&#8682; Caps On</span>
              <span className="kbd">&#9790; Focus</span>
              <span className="kbd">&#8595; 24.7 MB</span>
              <span className="kbd">&#9889; 80%</span>
            </div>
            <div className="amb-priv">
              <span className="lockswap" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="lk-c" src="/nb/icons/sf/lock_fill-semibold-w85.png" alt="" />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="lk-o" src="/nb/icons/sf/lock_open_fill-semibold-w85.png" alt="" />
              </span>
              <span>Privacy focused</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AboutBento() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="about-head reveal">
          <div className="sec-eyebrow">About Notchly</div>
          <p className="about-intro">
            The notch isn&rsquo;t a flaw to hide: <span className="serif">it&rsquo;s prime real estate.</span>{" "}
            Notchly keeps everything local &mdash; your clips, your calendar, your timers &mdash;
            with no account and nothing sent anywhere.
          </p>
        </div>
        <div className="abento">
          <div className="acard adark reveal">
            <svg className="aglyph" width="26" height="14" viewBox="0 0 26 14" fill="currentColor" aria-hidden="true">
              <rect width="26" height="14" rx="7" />
              <circle cx="13" cy="7" r="2.4" fill="#000" opacity=".85" />
            </svg>
            <p className="ahead">
              Built for the hardware: <span>chip and card geometry measured on real Macs, springs tuned to feel native</span>, down to the point.
            </p>
            <div className="ademo">
              <div className="apill" id="focus-pill" aria-hidden="true">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img className="am" src="/nb/icons/sf/moon_fill-semibold-w85.png" alt="" />
                <span className="at">Focus&nbsp;On</span>
              </div>
              <label className="atoggle">
                <input type="checkbox" id="focus-toggle" aria-label="Toggle the Focus chip demo" />
                <span className="knob" />
                <span className="albl">Focus</span>
              </label>
            </div>
          </div>
          <div className="acard amock reveal">
            <div className="amock-screen">
              <canvas className="amock-canvas" id="amock-canvas" aria-hidden="true" />
              <div className="amock-bar" aria-hidden="true">
                <span>
                  <b>Music</b>
                </span>
                <span id="amock-time">9:41</span>
              </div>
              <div className="amock-island" id="amock-island" aria-hidden="true">
                <span className="aart" />
                <span className="aeq">
                  <i />
                  <i />
                  <i />
                </span>
              </div>
              <span className="aglass">Lives in your notch</span>
              <span className="amock-dock" aria-hidden="true" />
            </div>
          </div>
          <div className="acard astat reveal">
            <div className="abig">12</div>
            <div className="astat-h">Built-in modules</div>
            <p>From now-playing to agent monitoring, everything ships inside one small native app.</p>
            <div className="arows" role="list">
              <div className="arow" role="listitem">
                <span className="albl2">Productivity</span>
                <span className="adots"><i /><i /><i /><i /><i /></span>
                <b>5</b>
              </div>
              <div className="arow" role="listitem">
                <span className="albl2">Media &amp; status</span>
                <span className="adots"><i /><i /><i /><i /></span>
                <b>4</b>
              </div>
              <div className="arow" role="listitem">
                <span className="albl2">System</span>
                <span className="adots"><i /><i /><i /></span>
                <b>3</b>
              </div>
            </div>
          </div>
          <div className="atiles reveal">
            <a className="atile hot" href="#features" title="Live activities" aria-label="Live activities">
              <svg width="24" height="12" viewBox="0 0 24 12" fill="currentColor" aria-hidden="true">
                <rect width="24" height="12" rx="6" />
              </svg>
            </a>
            <a className="atile" href="#tray" title="The Tray" aria-label="The Tray">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/nb/icons/sf/clipboard_fill-bold-000000.png" alt="" style={{ height: 22, width: "auto" }} />
            </a>
            <a className="atile" href="#how" title="Focus timer" aria-label="Focus timer">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/nb/icons/sf/mic_fill-bold-000000.png" alt="" style={{ height: 22, width: "auto" }} />
            </a>
            <a className="atile" href="#skins" title="App skins" aria-label="App skins">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/nb/icons/sf/video_fill-bold-000000.png" alt="" style={{ height: 15, width: "auto" }} />
            </a>
          </div>
          <div className="acard ared reveal">
            <div className="abig">$0</div>
            <h4>A month. Forever.</h4>
            <p>No subscription. One-time Pro unlock ({NOTCHLY_PRICE}) when you want every module &mdash; no bundle packs, no recurring fees.</p>
          </div>
          <div className="acard anum reveal">
            <div className="abig">60</div>
            <h4>Clips in the Tray</h4>
            <p>Your latest copies and captures, tagged and searchable. Pin what matters and it stays.</p>
          </div>
          <div className="acard anum hot reveal">
            <div className="abig">1&times;</div>
            <h4>One purchase</h4>
            <p>Buy Pro once and it&rsquo;s yours for good. Every future update included.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function UnderTheHood() {
  const specs = [
    { v: "38", u: "pt", l: "Island height, matched to the hardware notch — not approximated." },
    { v: "0.40 / 0.74", u: "", l: "Spring response and damping behind every resize and morph." },
    { v: "12", u: "", l: "Modules compiled into one small native binary." },
    { v: "~0", u: "% idle", l: "CPU when nothing is happening. It sleeps until something happens." },
    { v: "14+", u: "", l: "Runs on macOS Sonoma and later, Intel and Apple silicon." },
    { v: "1", u: ".dmg", l: "Drag, launch, done. No installer, no background services." },
  ];
  return (
    <section id="specs">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">Under the hood</div>
          <h2>
            Numbers,
            <br />
            <span className="serif">not adjectives.</span>
          </h2>
        </div>
        <div className="spec-grid">
          {specs.map((s, i) => (
            <div className={`spec${i === 0 ? " hotline" : ""} reveal`} key={s.l}>
              <div className="sv">
                {s.v}
                {s.u ? <small>{s.u}</small> : null}
              </div>
              <p className="sl">{s.l}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeatureAccordion() {
  return (
    <section id="tray">
      <div className="acc-track" id="accTrack">
        <span className="acc-anchor" id="dictation" style={{ top: "40%" }} />
        <span className="acc-anchor" id="calls" style={{ top: "72%" }} />
        <div className="acc-fill" aria-hidden="true" />
        <div className="acc-pin">
          <div className="wrap">
            <div className="acc" id="accordion" aria-label="Tray, Focus timer and Calendar">
              <article className="acc-card w-tray active" data-acc="tray">
                <div className="bisland" data-bi="tray" data-scale="0.72" data-loop="1" aria-hidden="true" />
                <div className="acc-scrim" aria-hidden="true" />
                <div className="acc-body">
                  <div className="acc-eyebrow">The Tray</div>
                  <h3>
                    Copy once.
                    <br />
                    <span className="serif">Find it forever.</span>
                  </h3>
                  <p>
                    Every clip &mdash; text, links, colors, files, screenshots &mdash; lands in
                    the Tray, tagged and searchable right above your keyboard.
                  </p>
                </div>
                <div className="acc-label" aria-hidden="true">Tray</div>
              </article>

              <article className="acc-card w-timer collapsed" data-acc="timer">
                <div className="bisland" data-bi="timer" data-scale="0.84" data-loop="1" aria-hidden="true" />
                <div className="acc-scrim" aria-hidden="true" />
                <div className="acc-body">
                  <div className="acc-eyebrow">Focus Timer</div>
                  <h3>
                    Deep work,
                    <br />
                    <span className="serif">on the clock.</span>
                  </h3>
                  <p>
                    Start a Pomodoro and watch the countdown breathe above your keyboard. Pause,
                    reset, or stack sessions without breaking flow.
                  </p>
                </div>
                <div className="acc-label" aria-hidden="true">Timer</div>
              </article>

              <article className="acc-card w-cal collapsed" data-acc="calendar">
                <div className="bisland" data-bi="calendar" data-scale="0.84" data-loop="1" aria-hidden="true" />
                <div className="acc-scrim" aria-hidden="true" />
                <div className="acc-body">
                  <div className="acc-eyebrow">Calendar</div>
                  <h3>
                    Never walk in late
                    <br />
                    <span className="serif">again.</span>
                  </h3>
                  <p>
                    The next event surfaces on its own, with a Join pill when it&rsquo;s time to
                    hop on the call &mdash; no calendar app required.
                  </p>
                </div>
                <div className="acc-label" aria-hidden="true">Calendar</div>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Dot({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill={color} />
    </svg>
  );
}

export function Skins() {
  return (
    <section id="skins">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">One island, many faces</div>
          <h2>
            Wherever you are,
            <br />
            <span className="serif">it keeps pace.</span>
          </h2>
          <p className="sec-sub">
            The island reshapes itself around whatever has your attention: media one moment, a
            countdown the next, your calendar when it matters.
          </p>
        </div>
        <div className="skins-grid">
          <div className="skin-card reveal">
            <div className="bscreen t-sky">
              <div className="bisland" data-bi="media" data-scale="0.62" data-loop="1" />
            </div>
            <h3>Media</h3>
            <p>Artwork and a live waveform while anything plays, from any provider.</p>
            <div className="brand-row">
              <span className="brand-chip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/nb/icons/music.png" alt="" />Apple Music
              </span>
              <span className="brand-chip">
                <Dot color="#1DB954" />Spotify
              </span>
              <span className="brand-chip">
                <Dot color="#FF0033" />YouTube Music
              </span>
            </div>
          </div>
          <div className="skin-card reveal">
            <div className="bscreen t-gray">
              <div className="bisland" data-bi="timer" data-scale="0.62" data-loop="1" />
            </div>
            <h3>Focus &amp; sessions</h3>
            <p>Pomodoro cycles and session state while you work, even from the background.</p>
            <div className="brand-row">
              <span className="brand-chip">Pomodoro</span>
              <span className="brand-chip">Session manager</span>
              <span className="brand-chip">Command scripts</span>
            </div>
          </div>
          <div className="skin-card reveal">
            <div className="bscreen t-mint">
              <div className="bisland" data-bi="calendar" data-scale="0.62" data-loop="1" />
            </div>
            <h3>Calendar &amp; alerts</h3>
            <p>The next event surfaces on its own, with a Join pill when it&rsquo;s time.</p>
            <div className="brand-row">
              <span className="brand-chip">Calendar</span>
              <span className="brand-chip">Reminders</span>
              <span className="brand-chip">Weather</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HowItWorks() {
  return (
    <section id="how">
      <div className="wrap">
        <div className="steps-grid">
          <div className="steps-head reveal">
            <div className="sec-eyebrow">How it works</div>
            <h2>
              Set it up once.
              <br />
              <span className="serif">Never think about it.</span>
            </h2>
          </div>
          <ol className="steps reveal">
            <li className="step">
              <span className="step-num">01.</span>
              <div>
                <h3>One app. One launch.</h3>
                <p>
                  Notchly is a single native Swift app: no setup wizard, no Electron shell. Open
                  it once and a Dynamic Island settles in around your MacBook&rsquo;s notch.
                  That&rsquo;s the whole setup.
                </p>
              </div>
            </li>
            <li className="step">
              <span className="step-num">02.</span>
              <div>
                <h3>Nothing you didn&rsquo;t allow.</h3>
                <p>
                  Each module asks for its own macOS permission the first time you turn it on:
                  media for what&rsquo;s playing, your calendar for upcoming events, the
                  microphone only if you enable voice features. Grant what you want, skip the
                  rest.
                </p>
              </div>
            </li>
            <li className="step">
              <span className="step-num">03.</span>
              <div>
                <h3>Your day, in the notch.</h3>
                <p>
                  Play a song, start a focus session, copy a link, and each becomes a live
                  activity above the keyboard. Glance to check it, hover to peek, click to
                  expand. Your clipboard, events and AirPods, right where your eyes already are.
                </p>
              </div>
            </li>
            <li className="step">
              <span className="step-num">04.</span>
              <div>
                <h3>Then it disappears.</h3>
                <p>
                  When nothing needs you, the island goes quiet: a slim black sliver shaped like
                  the notch it lives in. Status flashes surface for a second, then fade. You stop
                  noticing it&rsquo;s running. That&rsquo;s the point.
                </p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export function FaqSection() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">FAQ</div>
          <h2>
            Straight <span className="serif">answers.</span>
          </h2>
        </div>
        <div className="faq reveal">
          <details open>
            <summary>Which Macs does Notchly support?</summary>
            <div className="a">
              MacBook Pro 14&rdquo; and 16&rdquo; (2021 or later) and MacBook Air (2022 or
              later), running macOS Sonoma or newer. On displays without a physical notch,
              Notchly runs as a floating bar at the top of the screen &mdash; it never draws a
              fake notch over your display.
            </div>
          </details>
          <details>
            <summary>Is Notchly sold as a standalone tool or in a bundle?</summary>
            <div className="a">
              Strictly standalone. Notchly is sold individually for a one-time payment of {NOTCHLY_PRICE}
              with zero bundle packs and zero subscriptions.
            </div>
          </details>
          <details>
            <summary>Is Notchly a subscription?</summary>
            <div className="a">
              No. Notchly Pro is a one-time purchase of {NOTCHLY_PRICE} with future updates included. Buy
              once, and it&rsquo;s yours for good &mdash; no recurring fees, no account
              required to use the app.
            </div>
          </details>
          <details>
            <summary>What can live in the notch?</summary>
            <div className="a">
              Music and now-playing controls, your calendar with one-click join, the clipboard
              Tray, focus sessions, agent monitoring, AirPods battery, privacy indicators, downloads
              and more &mdash; twelve modules in total, each appearing only when it has
              something to say.
            </div>
          </details>
          <details>
            <summary>Does it work with Spotify and other players?</summary>
            <div className="a">
              Yes. Music controls work across system playback, so whatever is playing &mdash;
              Apple Music, Spotify, or a browser tab &mdash; shows up with artwork and a live
              waveform in the island.
            </div>
          </details>
          <details>
            <summary>Is my data private?</summary>
            <div className="a">
              Yes. Clips, events and timers are processed on your Mac. There is no cloud sync
              and no analytics attached to your content. Permissions are requested per feature,
              only when you turn that feature on.
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}

const CHK = (
  <svg className="chk" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9.25" />
    <path d="M8.2 12.35l2.55 2.55L15.9 9.5" />
  </svg>
);

export function Pricing() {
  return (
    <section id="pricing">
      <div className="wrap">
        <div className="sec-head reveal">
          <div className="sec-eyebrow">Standalone Pricing</div>
          <h2>
            Pay once.
            <br />
            <span className="serif">Own it always.</span>
          </h2>
        </div>
        <div className="price-card reveal">
          <div className="price-head">
            <span className="price-plan">Lifetime</span>
            <div className="price-line">
              <span className="price-now">{NOTCHLY_PRICE}</span>
              <span className="price-per">one-time</span>
            </div>
            <p className="price-desc">
              For Mac users who&rsquo;d rather own their tools than rent them. Every module,
              every update, one standalone payment.
            </p>
            <a className="price-cta" href="/checkout?product=notchly">
              Get Notchly Pro &mdash; {NOTCHLY_PRICE}
            </a>
          </div>
          <ul className="price-feats">
            <li>{CHK}<span>All 12 modules unlocked</span></li>
            <li>{CHK}<span>60-item clipboard with OCR search</span></li>
            <li>{CHK}<span>Session manager &amp; teleprompter</span></li>
            <li>{CHK}<span>Screen recording &amp; command shortcuts</span></li>
            <li>{CHK}<span>Unlimited widgets &amp; HUD replacement</span></li>
            <li>{CHK}<span>Agent monitoring (Claude Code &amp; Codex)</span></li>
            <li>{CHK}<span>No subscription, no bundles, no account</span></li>
          </ul>
          <p className="price-fine">One-time standalone purchase, updates included &middot; One Mac, lifetime</p>
        </div>
      </div>
    </section>
  );
}

export function FinalCta() {
  return (
    <div className="final">
      <div className="final-img" aria-hidden="true" />
      <div className="wrap final-copy reveal">
        <h2>
          Skip the app-switching.
          <br />
          <span className="serif">Just look up.</span>
        </h2>
        <div className="cta-row" style={{ marginTop: 30 }}>
          <a className="btn" href="/checkout?product=notchly">
            Get Notchly Pro &mdash; {NOTCHLY_PRICE}
          </a>
          <a className="btn ghost" href={downloadUrlFor("notchly")} download>
            Download for macOS
          </a>
        </div>
      </div>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="foot-top">
          <canvas className="foot-canvas" aria-hidden="true" />
          <div className="foot-scrim" aria-hidden="true" />
          <a className="foot-logo" href="#top">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon-512.png" alt="" width={28} height={28} aria-hidden="true" />
            Notchly
          </a>
          <div className="foot-statement">
            <span className="foot-eyebrow">The notch, put to work</span>
            <p>
              Everything the notch can catch <span className="dim">&mdash; music, clipboard, calendar, timers &mdash;</span> right
              where your eyes already are.
            </p>
          </div>
        </div>
        <div className="foot-mid">
          <div className="foot-contact">
            <span className="foot-eyebrow">Part of the Trexoo Standalone Suite</span>
            <a className="foot-mail" href="/products">
              Explore all 13 Tools &rarr;
            </a>
          </div>
          <div className="foot-cols">
            <div>
              <h4>Product</h4>
              <ul>
                <li><a href="#features">Features</a></li>
                <li><a href="#tray">The Tray</a></li>
                <li><a href="#skins">App skins</a></li>
                <li><a href="#pricing">Pricing ({NOTCHLY_PRICE})</a></li>
                <li><a href={downloadUrlFor("notchly")} download>Download</a></li>
              </ul>
            </div>
            <div>
              <h4>Sibling Tools</h4>
              <ul>
                <li><a href="/portpilot">PortPilot ({PORTPILOT_PRICE})</a></li>
                <li><a href="/spaceex">SpaceEX</a></li>
                <li><a href="/jsonlens">JSONLens ($4.99)</a></li>
                <li><a href="/hashcheck">HashCheck ($3.99)</a></li>
              </ul>
            </div>
            <div>
              <h4>Compare</h4>
              <ul>
                <li><a href="/support?app=notchly">Support</a></li>
                <li><a href="/checkout?product=notchly">Buy License</a></li>
                <li><a href="/products">All 13 Tools</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>&copy; {new Date().getFullYear()} Notchly &middot; Trexoo</span>
          <span className="foot-end">
            <a href="/refund">Refunds</a>
            <a href={NOTCHLY_CHECKOUT_HREF}>Buy {NOTCHLY_PRICE}</a>
            <a className="foot-x" href="https://x.com/probiex007" target="_blank" rel="noopener noreferrer" aria-label="Follow Notchly on X">
              <svg viewBox="0 0 24 24" width={15} height={15} fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </span>
        </div>
      </div>
      <div className="foot-wordmark" aria-hidden="true">Notchly</div>
    </footer>
  );
}

export function WaitlistModal() {
  return (
    <div className="wl-overlay" id="wlOverlay" hidden>
      <div className="wl-modal" role="dialog" aria-modal="true" aria-labelledby="wlTitle">
        <span className="wl-di" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-512.png" alt="" />
          Notchly
        </span>
        <button className="wl-close" id="wlClose" type="button" aria-label="Close">
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round">
            <path d="M1 1l10 10M11 1L1 11" />
          </svg>
        </button>
        <div id="wlBody">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="wl-logo" src="/icon-512.png" width={64} height={64} alt="Notchly" />
          <h3 id="wlTitle">Get Notchly updates</h3>
          <p className="wl-sub">
            Leave your email and we&rsquo;ll let you know when big Notchly updates ship. No spam,
            ever.
          </p>
          <form id="wlForm" noValidate>
            <input type="email" id="wlEmail" name="email" placeholder="you@example.com" autoComplete="email" required />
            <input type="text" className="wl-honey" name="_honey" tabIndex={-1} autoComplete="off" aria-hidden="true" />
            <button type="submit" className="btn" id="wlSubmit">
              Notify me
            </button>
          </form>
          <p className="wl-err" id="wlErr" hidden />
          <p className="wl-legal">One email at launch. Your address stays private.</p>
        </div>
        <div className="wl-done" id="wlDone" hidden>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="wl-logo" src="/icon-512.png" width={64} height={64} alt="" />
          <h3>You&rsquo;re on the list.</h3>
          <p className="wl-share-note" id="wlShareNote">Share Notchly with a friend who lives in their notch.</p>
          <div className="wl-share-row">
            <button type="button" className="wl-share-btn x" id="wlShareX">
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
              Share on X
            </button>
            <button type="button" className="wl-share-btn" id="wlShareCopy">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9.5 8.2 8.2 9.5a3.3 3.3 0 0 0 4.6 4.6l1.4-1.4M14.5 15.8l1.3-1.3a3.3 3.3 0 0 0-4.6-4.6L9.9 11.2" />
              </svg>
              <span id="wlCopyLabel">Copy link</span>
            </button>
          </div>
          <p className="wl-legal">We&rsquo;ll email you at launch. Thanks for the early support.</p>
        </div>
      </div>
    </div>
  );
}

export function MobileMenu() {
  return (
    <>
      <div className="mnav" aria-label="Main">
        <a className="mnav-logo" href="#top" aria-label="Notchly home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/icon-512.png" alt="" width={20} height={20} aria-hidden="true" />
          <span>Notchly</span>
        </a>
        <button className="mnav-btn" id="navBurger" aria-label="Open menu" aria-expanded="false" aria-controls="mobileMenu" type="button">
          <span />
          <span />
        </button>
      </div>
      <div className="mobile-menu" id="mobileMenu">
        <a href="#features">Features</a>
        <a href="#tray">The Tray</a>
        <a href="#pricing">Pricing ({NOTCHLY_PRICE})</a>
        <a className="mm-download" href="/checkout?product=notchly">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ width: 16, height: 16 }}>
            <path d={APPLE_DL} />
          </svg>
          Buy Notchly Pro ({NOTCHLY_PRICE})
        </a>
      </div>
    </>
  );
}
