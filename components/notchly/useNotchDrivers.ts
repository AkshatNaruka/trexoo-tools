/* Secondary drivers: nav chrome, dark tagline scrub, accordion, modal, misc demos.
   Complements useNotchEngine; same contract: mount against root DOM, return cleanup. */
import { latch } from "./islandEngine";

export function mountNotchDrivers(root: HTMLElement): () => void {
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
  const $$ = <T extends Element = HTMLElement>(sel: string) =>
    Array.from(root.querySelectorAll<T>(sel));
  const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const disposers: (() => void)[] = [];
  const ivals: ReturnType<typeof setInterval>[] = [];
  const alive = { v: true };

  /* ---------- nav: compact on scroll-down ---------- */
  const nav = $("nav.nb-nav");
  if (nav) {
    let last = window.scrollY;
    const update = () => {
      const y = window.scrollY;
      if (y < 64) nav.classList.remove("nav-compact");
      else if (y > last + 4) nav.classList.add("nav-compact");
      else if (y < last - 4) nav.classList.remove("nav-compact");
      last = y;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    disposers.push(() => window.removeEventListener("scroll", update));
  }

  /* ---------- NameDrop particles ---------- */
  {
    const g = $("#navGlow");
    if (g && !reduced) {
      const warm = [
        "rgba(255,255,255,.9)",
        "rgba(160,200,255,.85)",
        "rgba(255,205,180,.85)",
        "rgba(255,140,110,.8)",
        "rgba(150,190,255,.7)",
      ];
      for (let i = 0; i < 16; i++) {
        const p = document.createElement("i");
        p.style.setProperty("--x", (24 + Math.random() * 52).toFixed(1) + "%");
        p.style.setProperty("--s", (1.6 + Math.random() * 2).toFixed(1) + "px");
        p.style.setProperty("--d", (4.5 + Math.random() * 5).toFixed(2) + "s");
        p.style.setProperty("--dl", (-Math.random() * 8).toFixed(2) + "s");
        p.style.setProperty("--dx", ((Math.random() - 0.5) * 60).toFixed(0) + "px");
        p.style.setProperty("--o", (0.25 + Math.random() * 0.3).toFixed(2));
        p.style.setProperty("--c", warm[i % warm.length]);
        g.appendChild(p);
      }
    }
  }

  /* ---------- dark tagline: characters light up as you scroll ---------- */
  const dtEl = $("#darkTag");
  const tagEl = $("#darkTagline");
  if (dtEl && tagEl) {
    const logo = $("#dtLogo");
    const wash = $("#dtWhite");
    const light = $("#dtLight");
    const text = tagEl.textContent || "";
    tagEl.textContent = "";
    const chars: HTMLSpanElement[] = [];
    text.split(" ").forEach((w, i, arr) => {
      const ws = document.createElement("span");
      ws.className = "wd";
      for (const c of w) {
        const cs = document.createElement("span");
        cs.className = "ch";
        cs.textContent = c;
        ws.appendChild(cs);
        chars.push(cs);
      }
      tagEl.appendChild(ws);
      if (i < arr.length - 1) tagEl.appendChild(document.createTextNode(" "));
    });
    let wTop = 0;
    let wH = 1;
    let lastN = 0;
    const dtMeasure = () => {
      const r = dtEl.getBoundingClientRect();
      wTop = r.top + window.scrollY;
      wH = r.height;
    };
    dtMeasure();
    window.addEventListener("load", dtMeasure, { once: true });
    const upd = () => {
      const rTop = wTop - window.scrollY;
      const total = wH - window.innerHeight;
      const p = total > 0 ? clamp01(-rTop / total) : 1;
      const pinnedIn = rTop <= window.innerHeight * 0.15;
      tagEl.classList.toggle("in", pinnedIn);
      if (logo) logo.classList.toggle("in", pinnedIn);
      const n = Math.round(clamp01((p - 0.04) / 0.76) * chars.length);
      if (n !== lastN) {
        if (n > lastN) for (let i = lastN; i < n; i++) chars[i].classList.add("lit");
        else for (let i = n; i < lastN; i++) chars[i].classList.remove("lit");
        lastN = n;
      }
      const z = clamp01((p - 0.84) / 0.16);
      if (z > 0) {
        tagEl.style.opacity = String(1 - clamp01(z / 0.5));
        tagEl.style.transform = `scale(${(1 + z * 0.05).toFixed(3)})`;
        if (logo) {
          logo.style.opacity = tagEl.style.opacity;
          logo.style.transform = tagEl.style.transform;
        }
      } else {
        tagEl.style.opacity = "";
        tagEl.style.transform = "";
        if (logo) {
          logo.style.opacity = "";
          logo.style.transform = "";
        }
      }
      if (light instanceof HTMLElement) {
        light.style.opacity = String(Math.min(1, z * 1.8));
        light.style.transform = `translateY(-8%) scale(${(0.6 + z * 2.1).toFixed(2)})`;
      }
      if (wash instanceof HTMLElement) wash.style.opacity = String(clamp01((z - 0.78) / 0.22));
      const pin = dtEl.querySelector<HTMLElement>(".dark-tag-pin");
      if (pin) pin.style.opacity = String(1 - clamp01((p - 0.965) / 0.035));
      dtEl.style.pointerEvents = p > 0.98 ? "none" : "";
      latch.dtWhite = z > 0.55;
    };
    let dtTick = false;
    const onScrollDt = () => {
      if (dtTick) return;
      dtTick = true;
      requestAnimationFrame(() => {
        dtTick = false;
        upd();
      });
    };
    if (!reduced) window.addEventListener("scroll", onScrollDt, { passive: true });
    const onRzDt = () => {
      dtMeasure();
      upd();
    };
    window.addEventListener("resize", onRzDt, { passive: true });
    upd();
    disposers.push(() => {
      window.removeEventListener("scroll", onScrollDt);
      window.removeEventListener("resize", onRzDt);
    });
  }

  /* ---------- features hold gate ---------- */
  {
    const fhold = $(".feat-hold");
    const fpin = $(".feat-hold-pin");
    if (fhold && fpin) {
      const gateHold = () =>
        fhold.classList.toggle("no-hold", fpin.offsetHeight > window.innerHeight + 4);
      gateHold();
      window.addEventListener("resize", gateHold, { passive: true });
      window.addEventListener("load", gateHold, { once: true });
    }
  }

  /* ---------- feature accordion driver ---------- */
  {
    const track = $("#accTrack");
    const acc = $("#accordion");
    if (track && acc) {
      const cards = Array.from(acc.querySelectorAll<HTMLElement>(".acc-card"));
      const stacked = window.matchMedia("(max-width: 820px), (prefers-reduced-motion: reduce)");
      let cur = -1;
      let tTop = 0;
      let tH = 1;
      let lastAb = "";
      let lastRv = "";
      const accMeasure = () => {
        const r = track.getBoundingClientRect();
        tTop = r.top + window.scrollY;
        tH = r.height;
      };
      accMeasure();
      window.addEventListener("load", accMeasure, { once: true });
      const setActive = (i: number) => {
        if (i === cur) return;
        cur = i;
        cards.forEach((c, idx) => {
          c.classList.toggle("active", idx === i);
          c.classList.toggle("collapsed", idx !== i);
        });
      };
      const fill = track.querySelector<HTMLElement>(".acc-fill");
      const upd = () => {
        if (stacked.matches) {
          if (fill) fill.classList.remove("on");
          latch.accDark = false;
          return;
        }
        const vh = window.innerHeight;
        const rTop = tTop - window.scrollY;
        const rBottom = rTop + tH;
        const total = tH - vh;
        const p = total > 0 ? clamp01(-rTop / total) : 0;
        const ab = clamp01((vh * 0.32 - rTop) / (vh * 0.32)).toFixed(3);
        if (ab !== lastAb) {
          lastAb = ab;
          track.style.setProperty("--ab", ab);
        }
        const on = rTop < vh * 0.42 && rBottom > 0;
        if (fill) fill.classList.toggle("on", on);
        latch.accDark = on && +ab > 0.9;
        /* cards fade in during the approach (before the pin engages) so the
           rising black never plays over an empty viewport */
        const approach = (vh * 0.9 - rTop) / (vh * 0.35);
        const pinned = total > 0 ? p / 0.07 : 1;
        const reveal = clamp01(Math.max(approach, pinned)).toFixed(3);
        if (reveal !== lastRv) {
          lastRv = reveal;
          acc.style.opacity = reveal;
          acc.style.transform = +reveal < 1 ? `translateY(${((1 - +reveal) * 16).toFixed(1)}px)` : "";
        }
        const cycleP = clamp01((p - 0.07) / 0.93);
        const i = Math.min(cards.length - 1, Math.floor(cycleP * cards.length));
        setActive(i < 0 ? 0 : i);
      };
      let accTick = false;
      const onScrollAcc = () => {
        if (accTick) return;
        accTick = true;
        requestAnimationFrame(() => {
          accTick = false;
          upd();
        });
      };
      if (!stacked.matches) window.addEventListener("scroll", onScrollAcc, { passive: true });
      const onRzAcc = () => {
        accMeasure();
        upd();
      };
      window.addEventListener("resize", onRzAcc, { passive: true });
      upd();
      disposers.push(() => {
        window.removeEventListener("scroll", onScrollAcc);
        window.removeEventListener("resize", onRzAcc);
      });
    }
  }

  /* ---------- about bento: mock island cycle + clock + focus pill ---------- */
  {
    const CO =
      "linear(0.0, 0.037, 0.1263, 0.242, 0.3663, 0.4874, 0.5982, 0.6949, 0.7763, 0.8424, 0.8945, 0.9343, 0.9637, 0.9845, 0.9985, 1.0074, 1.0124, 1.0147, 1.0151, 1.0144, 1.0129, 1.0111, 1.0092, 1.0074, 1.0057, 1.0043, 1.0032, 1.0022, 1.0014, 1.0009, 1.0005, 1.0002, 1)";
    const CC =
      "linear(0.0, 0.0238, 0.0816, 0.1582, 0.2431, 0.3294, 0.4129, 0.4909, 0.562, 0.6256, 0.6819, 0.731, 0.7736, 0.8101, 0.8412, 0.8677, 0.89, 0.9088, 0.9246, 0.9377, 0.9487, 0.9578, 0.9653, 0.9716, 0.9767, 0.9809, 0.9844, 0.9873, 0.9896, 0.9916, 0.9931, 0.9944, 1)";
    const t = $("#focus-toggle") as HTMLInputElement | null;
    const p = $("#focus-pill");
    if (t && p)
      t.addEventListener("change", () => {
        if (t.checked) {
          p.style.transitionDuration = ".63s";
          p.style.transitionTimingFunction = CO;
          p.classList.add("on");
        } else {
          p.style.transitionDuration = ".54s";
          p.style.transitionTimingFunction = CC;
          p.classList.remove("on");
        }
      });
    const isl = $("#amock-island");
    if (isl && !reduced) {
      let open = false;
      let amVis = true;
      new IntersectionObserver(
        (es) => es.forEach((e) => (amVis = e.isIntersecting)),
        { rootMargin: "160px 0px" },
      ).observe(isl);
      const cyc = () => {
        if (!alive.v) return;
        if (document.hidden || !amVis) {
          setTimeout(cyc, 1500);
          return;
        }
        open = !open;
        if (open) {
          isl.style.transitionDuration = ".63s";
          isl.style.transitionTimingFunction = CO;
          isl.classList.add("exp");
          setTimeout(cyc, 2600);
        } else {
          isl.style.transitionDuration = ".54s";
          isl.style.transitionTimingFunction = CC;
          isl.classList.remove("exp");
          setTimeout(cyc, 1600);
        }
      };
      const startT = setTimeout(cyc, 900);
      disposers.push(() => clearTimeout(startT));
    } else if (isl) isl.classList.add("exp");
    const clk = $("#amock-time");
    if (clk) {
      const tickClock = () =>
        (clk.textContent = new Date().toLocaleTimeString([], {
          hour: "numeric",
          minute: "2-digit",
        }));
      tickClock();
      ivals.push(setInterval(tickClock, 15000));
    }
  }

  /* ---------- footer galaxy scrub (frames optional; poster fallback) ---------- */
  {
    const fcard = $(".foot-top");
    const fcanvas = $(".foot-canvas") as HTMLCanvasElement | null;
    if (fcard && fcanvas && !reduced) {
      const FN = 61;
      const FW = 1280;
      const FH = 664;
      fcanvas.width = FW;
      fcanvas.height = FH;
      const fctx = fcanvas.getContext("2d");
      const fframes: (HTMLImageElement | undefined)[] = new Array(FN);
      let fcur = -1;
      let floaded = false;
      let fstart = 0;
      let fend = 1;
      const fmeasure = () => {
        const r = fcard.getBoundingClientRect();
        fstart = r.top + window.scrollY - window.innerHeight;
        fend = document.documentElement.scrollHeight - window.innerHeight;
      };
      const fprog = () =>
        clamp01((window.scrollY - fstart) / Math.max(1, fend - fstart));
      const fdraw = () => {
        if (!fctx) return;
        const i = Math.round(fprog() * (FN - 1));
        if (i === fcur) return;
        const img = fframes[i];
        if (img && img.complete && img.naturalWidth) {
          fctx.drawImage(img, 0, 0, FW, FH);
          fcur = i;
        }
      };
      let fTick = false;
      const fqueue = () => {
        if (fTick) return;
        fTick = true;
        requestAnimationFrame(() => {
          fTick = false;
          fdraw();
        });
      };
      const fload = () => {
        if (floaded) return;
        floaded = true;
        /* only bulk-preload when the sequence actually exists (poster otherwise);
           probing f_002 avoids ~60 guaranteed 404s when frames aren't shipped */
        fetch("/nb/media/footer-seq/f_002.webp", { method: "HEAD" })
          .then((r) => r.ok)
          .catch(() => false)
          .then((ok) => {
            if (!ok) return;
            fmeasure();
            for (let i = 0; i < FN; i++) {
              const img = new Image();
              img.decoding = "async";
              img.onload = fqueue;
              img.src = `/nb/media/footer-seq/f_${("00" + (i + 1)).slice(-3)}.webp`;
              fframes[i] = img;
            }
            window.addEventListener("scroll", fqueue, { passive: true });
          });
        window.addEventListener(
          "resize",
          () => {
            fmeasure();
            fdraw();
          },
          { passive: true },
        );
      };
      const fio = new IntersectionObserver(
        (es) => es.forEach((e) => e.isIntersecting && (fio.disconnect(), fload())),
        { rootMargin: "700px 0px" },
      );
      fio.observe(fcard);
    }
  }

  /* ---------- mobile menu ---------- */
  {
    const burger = $("#navBurger");
    const menu = $("#mobileMenu");
    if (burger && menu) {
      const setOpen = (open: boolean) => {
        menu.classList.toggle("open", open);
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      };
      const onBurger = () => setOpen(!menu.classList.contains("open"));
      burger.addEventListener("click", onBurger);
      const onMenuClick = (e: Event) => {
        if ((e.target as HTMLElement).closest("a")) setOpen(false);
      };
      menu.addEventListener("click", onMenuClick);
      const onKey = (e: KeyboardEvent) => {
        if (e.key === "Escape") setOpen(false);
      };
      document.addEventListener("keydown", onKey);
      const onDoc = (e: Event) => {
        if (
          menu.classList.contains("open") &&
          !menu.contains(e.target as Node) &&
          !burger.contains(e.target as Node)
        )
          setOpen(false);
      };
      document.addEventListener("click", onDoc);
      disposers.push(() => {
        burger.removeEventListener("click", onBurger);
        menu.removeEventListener("click", onMenuClick);
        document.removeEventListener("keydown", onKey);
        document.removeEventListener("click", onDoc);
      });
    }
  }

  /* ---------- phone: send-to-your-Mac download links ---------- */
  if (window.matchMedia("(max-width: 720px)").matches) {
    const url = "https://notchly.app/";
    $$('a[href="/download"]').forEach((a) => {
      const original = a.innerHTML;
      const relabel = () => (a.textContent = "Send to your Mac");
      relabel();
      const onClick = (e: Event) => {
        e.preventDefault();
        if (navigator.share)
          navigator
            .share({ title: "Notchly for Mac", text: "Notchly \u2014 the Dynamic Island for the MacBook notch.", url })
            .catch(() => {});
        else if (navigator.clipboard?.writeText)
          navigator.clipboard
            .writeText(url)
            .then(() => {
              a.textContent = "Link copied \u2014 open on your Mac";
              setTimeout(relabel, 2600);
            })
            .catch(() => window.prompt("Open this on your Mac:", url));
        else window.prompt("Open this on your Mac:", url);
      };
      a.addEventListener("click", onClick);
      disposers.push(() => {
        a.removeEventListener("click", onClick);
        a.innerHTML = original;
      });
    });
  }

  /* ---------- waitlist modal ---------- */
  {
    const overlay = $("#wlOverlay");
    if (overlay) {
      const form = $("#wlForm") as HTMLFormElement | null;
      const email = $("#wlEmail") as HTMLInputElement | null;
      const bodyEl = $("#wlBody");
      const done = $("#wlDone");
      const err = $("#wlErr");
      const submit = $("#wlSubmit") as HTMLButtonElement | null;
      const noteEl = $("#wlShareNote");
      let lastFocus: Element | null = null;
      let boosted = false;

      const openModal = (e: Event) => {
        e.preventDefault();
        lastFocus = document.activeElement;
        overlay.hidden = false;
        requestAnimationFrame(() => overlay.classList.add("show"));
        document.body.style.overflow = "hidden";
        setTimeout(() => email?.focus(), 90);
      };
      const closeModal = () => {
        overlay.classList.remove("show");
        document.body.style.overflow = "";
        setTimeout(() => (overlay.hidden = true), 300);
        if (lastFocus instanceof HTMLElement) lastFocus.focus();
      };
      const triggers = $$("[data-waitlist]");
      triggers.forEach((t) => t.addEventListener("click", openModal));
      const closeBtn = $("#wlClose");
      closeBtn?.addEventListener("click", closeModal);
      const onOverlayClick = (e: Event) => {
        if (e.target === overlay) closeModal();
      };
      overlay.addEventListener("click", onOverlayClick);
      const onKeyM = (e: KeyboardEvent) => {
        if (e.key === "Escape" && !overlay.hidden) closeModal();
      };
      document.addEventListener("keydown", onKeyM);

      const showDone = () => {
        if (bodyEl && done) {
          bodyEl.hidden = true;
          done.hidden = false;
        }
      };
      const SHARE_URL = "https://notchly.app";
      const SHARE_TEXT =
        "Notchly turns my MacBook notch into a Dynamic Island: music, clipboard, calendar and timers, all on-device.";
      const boost = () => {
        if (boosted) return;
        boosted = true;
        if (noteEl) noteEl.textContent = "Shared \u2014 thank you! We\u2019ll email you at launch.";
      };
      form?.addEventListener("submit", (e) => {
        e.preventDefault();
        if (!err || !email || !submit) return;
        err.hidden = true;
        const val = email.value.trim();
        if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(val)) {
          err.textContent = "Please enter a valid email address.";
          err.hidden = false;
          email.focus();
          return;
        }
        if ((form.querySelector(".wl-honey") as HTMLInputElement)?.value) return;
        submit.disabled = true;
        submit.textContent = "Joining\u2026";
        try {
          localStorage.setItem("nb_waitlist", "1");
        } catch {}
        setTimeout(showDone, 450);
      });
      $("#wlShareX")?.addEventListener("click", () => {
        window.open(
          "https://twitter.com/intent/tweet?text=" +
            encodeURIComponent(SHARE_TEXT) +
            "&url=" +
            encodeURIComponent(SHARE_URL),
          "_blank",
          "noopener,width=560,height=480",
        );
        boost();
      });
      const copyBtn = $("#wlShareCopy");
      const copyLabel = $("#wlCopyLabel");
      copyBtn?.addEventListener("click", () => {
        const flash = () => {
          if (copyLabel) {
            copyLabel.textContent = "Copied!";
            setTimeout(() => (copyLabel.textContent = "Copy link"), 1600);
          }
          boost();
        };
        if (navigator.clipboard?.writeText) navigator.clipboard.writeText(SHARE_URL).then(flash, flash);
        else flash();
      });

      disposers.push(() => {
        triggers.forEach((t) => t.removeEventListener("click", openModal));
        overlay.removeEventListener("click", onOverlayClick);
        document.removeEventListener("keydown", onKeyM);
        document.body.style.overflow = "";
      });
    }
  }

  return () => {
    alive.v = false;
    ivals.forEach(clearInterval);
    disposers.forEach((d) => d());
  };
}
