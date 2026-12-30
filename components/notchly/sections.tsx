/* Presentational sections for the Notchly island homepage.
   Interactive behavior is wired in NotchSite.tsx via element ids/data attrs. */

import { downloadUrlFor } from "@/lib/downloads";
import { NOTCHLY_CHECKOUT_HREF, NOTCHLY_DOWNLOAD_HREF, NOTCHLY_PRICE, PORTPILOT_PRICE } from "./catalog";

const APPLE_DL =
  "M12 3v12M8.5 6.5 12 3l3.5 3.5M7.5 10H6a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2h-1.5";

export function Ticker() {
  const items = [
    "Free + Pro",
    "Apple silicon & Intel",
    "Native Swift",
    "Floating bar mode",
    "Clipboard Tray",
    "Calendar & Reminders",
    "AirPods battery",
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
            <div className="abig">18</div>
            <div className="astat-h">Widgets built in</div>
            <p>6 stay free forever (Clock, Battery, Storage, Shortcuts, Calendar, Uptime). Pro unlocks all 12 extra widgets.</p>
            <div className="arows" role="list">
              <div className="arow" role="listitem">
                <span className="albl2">Free widgets</span>
                <span className="adots"><i /><i /><i /></span>
                <b>6</b>
              </div>
              <div className="arow" role="listitem">
                <span className="albl2">Pro widgets</span>
                <span className="adots"><i /><i /><i /><i /><i /></span>
                <b>12</b>
              </div>
              <div className="arow" role="listitem">
                <span className="albl2">Active slots (Pro)</span>
                <span className="adots"><i /><i /><i /><i /></span>
                <b>12</b>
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
            <div className="abig">{NOTCHLY_PRICE}</div>
            <h4>Pro, once</h4>
            <p>Core tools stay free forever. One offline key unlocks Pro on every Mac you own.</p>
          </div>
          <div className="acard anum reveal">
            <div className="abig">60</div>
            <h4>Clips in the Tray (Pro)</h4>
            <p>5 clips stay free. Pro expands the Tray to 60 searchable clips with Vision OCR.</p>
          </div>
          <div className="acard anum hot reveal">
            <div className="abig">1&times;</div>
            <h4>One download</h4>
            <p>Download Free now. Open Settings, click Enter Key under Account, and paste a Pro key if you upgrade later.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function UnderTheHood() {
  const specs = [
    { v: "38", u: "pt", l: "Island height, matched to the hardware notch, with a floating bar on displays without one." },
    { v: "0.40 / 0.74", u: "", l: "Spring response and damping behind every resize and morph." },
    { v: "6 / 12", u: "", l: "6 free widgets plus 12 Pro widgets compiled into one native Swift binary." },
    { v: "~0", u: "% idle", l: "CPU when nothing is happening. It sleeps until something happens." },
    { v: "14+", u: "", l: "Runs on macOS Sonoma or later, universal for Apple silicon and Intel." },
    { v: "1", u: ".zip", l: "Universal build. Drag into Applications, launch, and paste a Pro key if you upgrade." },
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
              macOS 14 (Sonoma) or later on both Apple silicon and Intel Macs. On MacBooks with
              a notch it wraps around the camera housing. On any Mac or external display without a
              notch, Notchly runs as a floating bar at the top of the screen. The installer checks
              your Mac before installing.
            </div>
          </details>
          <details>
            <summary>What is Free and what is in Pro?</summary>
            <div className="a">
              Free includes Home, Music controls, Shelf (10 items), Clipboard (5 items), Bookmarks
              (5 items), Quick Access, Time, Tools, full-screen capture, audio notes, Zoom/Google Meet call controls, and 6 widgets (Clock,
              Battery, Storage, Shortcuts, Calendar, Uptime) with up to 3 active slots. Pro
              ({NOTCHLY_PRICE} once) unlocks 12 extra widgets, 12 active slots, 60 clipboard items
              with OCR, 40 bookmarks, 100 shelf items, coding agent monitor, Teleprompter,
              Sessions, Productivity, screen recording, camera, Region/Window capture, browser
              controls, and Classic/Minimal HUD styles.
            </div>
          </details>
          <details>
            <summary>Is Notchly a subscription?</summary>
            <div className="a">
              No. Free stays free with no time limit. Pro is {NOTCHLY_PRICE} once for every Mac
              you own, with updates included. Your offline TREX- license key is checked on your Mac.
            </div>
          </details>
          <details>
            <summary>How do I unlock Pro?</summary>
            <div className="a">
              Buy once on Trexoo to receive an offline TREX- license key by email and on the
              confirmation page. Open Notchly, open Settings, click Enter Key under Account, and paste the key. No
              account or internet check is needed after that.
            </div>
          </details>
          <details>
            <summary>Does it work with Spotify and other players?</summary>
            <div className="a">
              Yes. Music controls work across system playback, so whatever is playing (Apple Music,
              Spotify, or a browser tab) shows up with artwork and a live waveform in the island.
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
          <div className="sec-eyebrow">Free + Pro</div>
          <h2>
            Free essentials. <span className="serif">Pro once for {NOTCHLY_PRICE}.</span>
          </h2>
        </div>
        <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))", alignItems: "stretch" }}>
          <div className="price-card reveal" style={{ maxWidth: "none", margin: 0 }}>
            <div className="price-head">
              <span className="price-plan">Free</span>
              <div className="price-line">
                <span className="price-now">$0</span>
                <span className="price-per">forever</span>
              </div>
              <p className="price-desc">
                No account, no time limit, no card. Universal for Apple silicon and Intel.
              </p>
              <a className="price-cta" href={NOTCHLY_DOWNLOAD_HREF} style={{ background: "#f4f4f5", color: "#09090b" }}>
                Download Free
              </a>
            </div>
            <ul className="price-feats">
              <li>{CHK}<span>Home, Music, Shelf (10 items), Time &amp; Tools</span></li>
              <li>{CHK}<span>6 free widgets (up to 3 active slots)</span></li>
              <li>{CHK}<span>Clipboard (5 items) &amp; Bookmarks (5 items)</span></li>
              <li>{CHK}<span>Full-screen capture, audio notes, call controls &amp; floating bar fallback</span></li>
              <li>{CHK}<span>macOS 14+ on Apple silicon and Intel</span></li>
            </ul>
            <p className="price-fine"><a href="/downloads">One-line installer and checksums</a></p>
          </div>
          <div className="price-card reveal" style={{ maxWidth: "none", margin: 0 }}>
            <div className="price-head">
              <span className="price-plan">Pro</span>
              <div className="price-line">
                <span className="price-now">{NOTCHLY_PRICE}</span>
                <span className="price-per">once</span>
              </div>
              <p className="price-desc">
                One offline TREX- license key unlocks every Pro feature on every Mac you own.
              </p>
              <a className="price-cta" href={NOTCHLY_CHECKOUT_HREF}>
                Buy Pro for {NOTCHLY_PRICE}
              </a>
            </div>
            <ul className="price-feats">
              <li>{CHK}<span>12 extra widgets (up to 12 active slots)</span></li>
              <li>{CHK}<span>60 clipboard items with OCR &amp; 40 bookmarks</span></li>
              <li>{CHK}<span>100 shelf items, Sessions &amp; Productivity</span></li>
              <li>{CHK}<span>Coding agent monitor &amp; Teleprompter</span></li>
              <li>{CHK}<span>Screen recording, Camera, Region/Window capture</span></li>
              <li>{CHK}<span>Browser controls &amp; Classic/Minimal HUD styles</span></li>
              <li>{CHK}<span>No subscription, updates included</span></li>
            </ul>
            <p className="price-fine"><a href="/refund">Refund policy</a></p>
          </div>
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
          <a className="btn" href="#pricing">See what is included</a>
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
              Explore all apps &rarr;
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
                <li><a href={NOTCHLY_DOWNLOAD_HREF}>Download</a></li>
                <li><a href="/products">All apps</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="foot-bottom">
          <span>&copy; {new Date().getFullYear()} Notchly &middot; Trexoo</span>
          <span className="foot-end">
            <a href="/refund">Refunds</a>
            <a href={NOTCHLY_DOWNLOAD_HREF}>Download</a>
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
        <a className="mm-download" href={NOTCHLY_DOWNLOAD_HREF}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ width: 16, height: 16 }}>
            <path d={APPLE_DL} />
          </svg>
          Download Notchly
        </a>
      </div>
    </>
  );
}
