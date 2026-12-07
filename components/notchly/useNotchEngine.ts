/* Interaction engine for the Notchly island homepage.
   Mounts every behavior from the design package (scrub choreography, island state
   machine, dock physics, loops, drivers) against the mounted DOM and returns cleanup. */
import {
  STATES,
  ORDER,
  AUTO_OPEN,
  setMotion,
  mic,
  capsSVG,
  batterySVG,
  boltSVG,
  checkSVG,
} from "./islandKit";
import type { StateName } from "./islandKit";
import { CARDS, ELL } from "./islandCards";
import {
  fitChipWidth,
  chipHTML,
  cardHTML,
  fillRing,
  mountBislands,
  latch,
} from "./islandEngine";

export function mountNotchEngine(root: HTMLElement): () => void {
  const $ = <T extends Element = HTMLElement>(sel: string) => root.querySelector<T>(sel);
  const $$ = <T extends Element = HTMLElement>(sel: string) =>
    Array.from(root.querySelectorAll<T>(sel));
  const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const disposers: (() => void)[] = [];
  const ivals: ReturnType<typeof setInterval>[] = [];
  const alive = { v: true };
  const visState = { count: 1 };

  /* ---------- reveal on scroll ---------- */
  {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    $$(".reveal").forEach((el) => io.observe(el));
    disposers.push(() => io.disconnect());
  }

  /* ---------- ticker duplication ---------- */
  {
    const track = $("#tickerTrack");
    if (track) track.innerHTML += track.innerHTML;
  }

  /* ---------- clocks ---------- */
  {
    const clockEl = $("#clock");
    const tick = () => {
      const d = new Date();
      const h = d.getHours() % 12 || 12;
      const t =
        h + ":" + String(d.getMinutes()).padStart(2, "0") + (d.getHours() < 12 ? " AM" : " PM");
      if (clockEl) clockEl.textContent = t;
    };
    tick();
    ivals.push(setInterval(tick, 30000));
  }

  /* ---------- island visibility counter ---------- */
  {
    const vis = new WeakMap<Element, boolean>();
    let first = true;
    const io = new IntersectionObserver(
      (es) => {
        if (first) {
          first = false;
          visState.count = 0;
        }
        es.forEach((e) => {
          const was = vis.get(e.target) || false;
          if (e.isIntersecting !== was) {
            vis.set(e.target, e.isIntersecting);
            visState.count = Math.max(0, visState.count + (e.isIntersecting ? 1 : -1));
          }
        });
      },
      { rootMargin: "80px 0px" },
    );
    $$(".island").forEach((i) => io.observe(i));
    disposers.push(() => io.disconnect());
  }

  /* ---------- hero island state machine ---------- */
  const island = $(".island#island") || $("#island");
  const flankL = $("#flankL");
  const flankR = $("#flankR");
  const cardwrap = $("#cardwrap");
  let current: StateName = "music";

  function setState(name: StateName) {
    if (!island || !flankL || !flankR || !cardwrap) return;
    current = name;
    setMotion(island, "swap");
    const s = STATES[name];
    island.className = `island st-${name} swapping`;
    island.style.minWidth = s.w + "px";
    island.style.height = (s.h || 38) + "px";
    flankL.innerHTML = s.l;
    flankR.innerHTML = s.r;
    cardwrap.innerHTML = "";
    fitChipWidth(island, s.w);
    requestAnimationFrame(() => requestAnimationFrame(() => island.classList.remove("swapping")));
    if (name === "airpods") fillRing(flankR.querySelector(".rfill"), 30);
  }
  function expand() {
    if (!island || !cardwrap) return;
    const c = CARDS[current];
    if (!c || island.classList.contains("open")) return;
    setMotion(island, "open");
    cardwrap.innerHTML = ELL + c.html;
    island.classList.add("open");
    island.style.minWidth = c.w + "px";
    island.style.height = c.h + "px";
  }
  function collapse() {
    if (!island) return;
    if (!island.classList.contains("open")) return;
    setMotion(island, "close");
    const s = STATES[current];
    island.classList.remove("open");
    island.style.minWidth = s.w + "px";
    island.style.height = (s.h || 38) + "px";
  }
  function go(name: StateName) {
    setState(name);
    if (AUTO_OPEN[name]) expand();
  }

  /* click / hover on the hero island */
  if (island) {
    const onClick = () => (island.classList.contains("open") ? collapse() : expand());
    const onEnter = () => {
      if (island.classList.contains("open") || island.classList.contains("asnotch")) return;
      island.classList.add("hovering");
      island.style.minWidth = STATES[current].w + 14 + "px";
      island.style.height = "40px";
    };
    const onLeave = () => {
      if (!island.classList.contains("hovering")) return;
      island.classList.remove("hovering");
      if (!island.classList.contains("open")) {
        island.style.minWidth = STATES[current].w + "px";
        island.style.height = (STATES[current].h || 38) + "px";
      }
    };
    island.addEventListener("click", onClick);
    island.addEventListener("mouseenter", onEnter);
    island.addEventListener("mouseleave", onLeave);
    setState("music");
  }

  /* ---------- features scene: one island cycling lives ---------- */
  const sceneEl = $("#sceneIsland");
  if (sceneEl && !reduced) {
    const SCENE: StateName[] = [
      "media",
      "airpods",
      "call",
      "transcribe",
      "browser",
      "message",
      "tray",
      "timer",
      "privacy",
      "locked",
    ];
    const GROUPS: Record<string, StateName[]> = {
      music: ["media", "airpods"],
      meetings: ["call", "transcribe"],
      apps: ["browser", "message", "tray"],
      system: ["timer", "privacy", "locked"],
    };
    const GROUP_OF: Partial<Record<StateName, string>> = {};
    Object.keys(GROUPS).forEach((g) => GROUPS[g].forEach((n) => (GROUP_OF[n] = g)));
    const OPENS: Partial<Record<StateName, number>> = { timer: 1, tray: 1, transcribe: 1, call: 1 };
    const SCALE_OF: Partial<Record<StateName, number>> = { tray: 0.88 };
    const sceneTags = $$(".scene-tags span");
    let sci = 0;
    let sceneOpenT: ReturnType<typeof setTimeout> | null = null;

    const sceneSet = (name: StateName, firstTime?: boolean) => {
      const st = STATES[name];
      if (sceneOpenT) {
        clearTimeout(sceneOpenT);
        sceneOpenT = null;
      }
      const wasOpen = sceneEl.classList.contains("open");
      if (!firstTime) setMotion(sceneEl, wasOpen ? "close" : "swap");
      sceneEl.className = `island bloop st-${name}`;
      if (window.matchMedia("(min-width: 901px)").matches)
        sceneEl.style.setProperty("--iscale", String(SCALE_OF[name] || 1));
      else sceneEl.style.removeProperty("--iscale");
      sceneEl.style.minWidth = st.w + "px";
      sceneEl.style.height = (st.h || 38) + "px";
      requestAnimationFrame(() => fitChipWidth(sceneEl, st.w));
      const body = sceneEl.querySelector<HTMLElement>(".scbody");
      const fill = () => {
        if (!body) return;
        body.innerHTML =
          chipHTML(name) + (OPENS[name] && CARDS[name] ? cardHTML(name) : "");
        body.style.opacity = "1";
        fillRing(body.querySelector(".rfill"));
      };
      if (firstTime) fill();
      else {
        if (body) body.style.opacity = "0";
        setTimeout(fill, 170);
      }
      if (OPENS[name] && CARDS[name] && !reduced) {
        sceneOpenT = setTimeout(() => {
          const c = CARDS[name]!;
          setMotion(sceneEl, "open");
          sceneEl.classList.add("open");
          sceneEl.style.minWidth = c.w + "px";
          sceneEl.style.height = c.h + "px";
        }, firstTime ? 600 : 950);
      }
      sceneTags.forEach((t) => t.classList.toggle("on", t.dataset.group === GROUP_OF[name]));
    };

    let sceneTimer: ReturnType<typeof setInterval> | null = null;
    const startCycle = () => {
      if (reduced || sceneTimer) return;
      sceneTimer = setInterval(() => {
        if (document.hidden || !visState.count) return;
        sci = (sci + 1) % SCENE.length;
        sceneSet(SCENE[sci]);
      }, 2800);
      ivals.push(sceneTimer);
    };
    const stopCycle = () => {
      if (sceneTimer) {
        clearInterval(sceneTimer);
        sceneTimer = null;
      }
    };
    sceneSet("media", true);
    startCycle();
    let groupTimer: ReturnType<typeof setInterval> | null = null;
    sceneTags.forEach((t) => {
      t.addEventListener("mouseenter", () => {
        stopCycle();
        if (groupTimer) {
          clearInterval(groupTimer);
          groupTimer = null;
        }
        const g = GROUPS[t.dataset.group || ""] || SCENE;
        let gi = 0;
        sci = SCENE.indexOf(g[0]);
        sceneSet(g[0]);
        if (!reduced && g.length > 1) {
          groupTimer = setInterval(() => {
            gi = (gi + 1) % g.length;
            sci = SCENE.indexOf(g[gi]);
            sceneSet(g[gi]);
          }, 2400);
          ivals.push(groupTimer);
        }
      });
      t.addEventListener("mouseleave", () => {
        if (groupTimer) {
          clearInterval(groupTimer);
          groupTimer = null;
        }
        startCycle();
      });
    });
  }

  /* ---------- ambient bursts ---------- */
  const burstEl = $("#burstIsland");
  if (burstEl && !reduced) {
    {
      const ON =
        '<span style="margin-right:15px;font-size:11px;font-weight:600;color:rgba(255,255,255,.85)">On</span>';
      const BURSTS: { w?: number; l: string; r: string; name?: StateName }[] = [
        { name: "calendar", l: "", r: "" },
        {
          w: 264,
          l: `<span style="margin-left:15px;display:inline-flex">${capsSVG(12)}</span>`,
          r: ON,
        },
        {
          w: 350,
          l: `<span style="margin-left:14px;display:inline-flex">${batterySVG(17)}</span><span style="margin-left:5px;display:inline-flex">${boltSVG(10)}</span>`,
          r: '<span class="mono" style="margin-right:14px;font-size:12px;font-weight:600;color:rgba(255,255,255,.85)">87%</span>',
        },
        {
          w: 298,
          l: '<img src="/nb/icons/sf/moon_fill-semibold-w85.png" style="max-height:12px;margin-left:15px;display:block" alt="">',
          r: ON,
        },
        {
          w: 264,
          l: `<span style="margin-left:15px;display:inline-flex">${mic(12, "#FF453A")}</span>`,
          r: ON,
        },
        {
          w: 240,
          l: `<span style="margin-left:15px;display:inline-flex">${checkSVG(12)}</span>`,
          r: '<span style="margin-right:15px;font-size:11px;font-weight:600;color:rgba(255,255,255,.85)">Saved</span>',
        },
      ];
      const burstHTML = (b: { l: string; r: string }) =>
        `<div class="chipwrap"><div class="flank">${b.l}</div><div class="notchgap"></div><div class="flank">${b.r}</div></div>`;
      let bstep = 0;
      let stopped = false;
      const burstStep = () => {
        if (stopped) return;
        if (document.hidden || !visState.count) {
          setTimeout(burstStep, 1500);
          return;
        }
        const b = BURSTS[bstep % BURSTS.length];
        bstep++;
        const bst = b.name ? STATES[b.name] : null;
        const bw = b.name ? bst!.w : b.w!;
        const body = burstEl.querySelector<HTMLElement>(".scbody");
        setMotion(burstEl, "swap");
        burstEl.classList.remove("asnotch");
        burstEl.style.minWidth = bw + "px";
        burstEl.style.height = "38px";
        if (body) {
          body.innerHTML = b.name ? chipHTML(b.name) : burstHTML(b);
          body.style.opacity = "1";
        }
        fitChipWidth(burstEl, bw);
        setTimeout(() => {
          if (stopped) return;
          setMotion(burstEl, "close");
          if (body) body.style.opacity = "0";
          burstEl.classList.add("asnotch");
          burstEl.style.minWidth = "160px";
          burstEl.style.height = "34px";
          setTimeout(burstStep, 720);
        }, 1080);
      };
      const startT = setTimeout(burstStep, 1600);
      disposers.push(() => {
        stopped = true;
        clearTimeout(startT);
      });
    }
  }

  /* ---------- bento/skins/accordion islands ---------- */
  mountBislands(reduced);

  /* ---------- charge-ring pulse ---------- */
  ivals.push(
    setInterval(() => {
      if (document.hidden || !visState.count) return;
      $$(".rfill").forEach((rf) => (rf.style.strokeDashoffset = "51.84"));
      setTimeout(
        () => $$(".rfill").forEach((rf) => (rf.style.strokeDashoffset = "6.74")),
        900,
      );
    }, 8400),
  );

  /* ---------- browser identity cycle ---------- */
  {
    const BCYCLE: [string, string, string, string][] = [
      ["Safari", "/nb/icons/safari.png", "google.com", "41,140,255"],
      ["Chrome", "/nb/icons/chrome.png", "youtube.com", "66,133,245"],
      ["Brave", "/nb/icons/brave.png", "github.com", "250,115,56"],
      ["Comet", "/nb/icons/comet.png", "figma.com", "36,184,184"],
    ];
    let bci = 0;
    if (!reduced)
      ivals.push(
        setInterval(() => {
          if (document.hidden || !visState.count) return;
          if (!root.querySelector("[data-bicon]")) return;
          bci = (bci + 1) % BCYCLE.length;
          $$("[data-bicon]").forEach((im) => ((im as HTMLImageElement).src = BCYCLE[bci][1]));
          $$("[data-bname]").forEach((nm) => (nm.textContent = BCYCLE[bci][0]));
          $$("[data-bdom]").forEach((dm) => {
            dm.textContent = BCYCLE[bci][2];
            (dm as HTMLElement).style.color = `rgb(${BCYCLE[bci][3]})`;
          });
          $$("[data-btab]").forEach(
            (tc) =>
              ((tc as HTMLElement).style.boxShadow = `inset 0 0 0 2px rgba(${BCYCLE[bci][3]},.85)`),
          );
          $$("[data-bhost]").forEach(
            (bh) => ((bh as HTMLElement).style.color = `rgba(${BCYCLE[bci][3]},.9)`),
          );
        }, 2800),
      );
  }

  /* ---------- call-chip mic toggle ---------- */
  if (!reduced) {
    {
      const slash = (s: string) => s.replace("</svg>", '<line x1="1" y1="0.5" x2="11" y2="13.5" stroke="rgba(255,255,255,.85)" stroke-width="1.5" stroke-linecap="round"/></svg>');
      const micSVG = mic(14, "#FF453A");
      const micSlash = slash(mic(14, "rgba(255,255,255,.85)"));
      const micBlack = mic(16, "#000");
      const micSlashW = slash(mic(16, "rgba(255,255,255,.9)"));
      let micLive = true;
      ivals.push(
        setInterval(() => {
          if (document.hidden || !visState.count) return;
          micLive = !micLive;
          $$("[data-mictoggle]").forEach((b) => (b.innerHTML = micLive ? micSVG : micSlash));
          $$("[data-cmic]").forEach((c) => {
            const el = c as HTMLElement;
            el.style.background = micLive ? "#fff" : "rgba(255,255,255,.12)";
            el.innerHTML = micLive ? micBlack : micSlashW;
          });
          $$("[data-cmiccap]").forEach((c) => (c.textContent = micLive ? "Mute" : "Unmute"));
          $$("[data-onair]").forEach(
            (o) => ((o as HTMLElement).style.opacity = micLive ? "1" : "0"),
          );
        }, 4200),
      );
    }
  }

  /* ---------- waveforms + timers ---------- */
  if (!reduced) {
    const ampLevels: number[] = [];
    for (let a = 0; a < 110; a++) ampLevels.push(0.12 + Math.abs(Math.sin(a * 0.7)) * 0.5);
    let lastMediaTick = 0;
    let lastAmpTick = 0;
    const animateWaves = () => {
      if (!alive.v) return;
      if (visState.count && !document.hidden) {
        const now = Date.now();
        if (now - lastMediaTick >= 160) {
          lastMediaTick = now;
          const t = now / 1000;
          $$("[data-mediawave] i, [data-wave] i").forEach((bar, i) => {
            (bar as HTMLElement).style.height =
              (3.5 + Math.abs(Math.sin(t * 3.4 + i * 0.92)) * 8.5).toFixed(1) + "px";
          });
        }
        if (now - lastAmpTick >= 90) {
          lastAmpTick = now;
          const speech =
            Math.abs(Math.sin(now / 340)) * 0.55 +
            Math.abs(Math.sin(now / 117)) * 0.3 +
            Math.random() * 0.15;
          ampLevels.push(Math.min(1, speech));
          ampLevels.shift();
          $$("[data-amp]").forEach((amp) => {
            const maxH = parseFloat((amp as HTMLElement).dataset.max || "15") || 15;
            const bars = amp.children;
            for (let i = 0; i < bars.length; i++) {
              const lv = ampLevels[110 - bars.length + i] || 0;
              (bars[i] as HTMLElement).style.height = Math.max(2, maxH * lv).toFixed(1) + "px";
            }
          });
        }
      }
      requestAnimationFrame(animateWaves);
    };
    requestAnimationFrame(animateWaves);
  }
  const fmtTimer = (v: number) => Math.floor(v / 60) + ":" + String(v % 60).padStart(2, "0");
  ivals.push(
    setInterval(() => {
      $$("[data-timer]").forEach((el) => {
        const e = el as HTMLElement;
        const v = parseInt(e.dataset.timer || "0", 10) + 1;
        e.dataset.timer = String(v);
        e.textContent = fmtTimer(v);
      });
      $$("[data-cdown]").forEach((el) => {
        const e = el as HTMLElement;
        if (!e.dataset.start) e.dataset.start = e.dataset.cdown || "0";
        let v = parseInt(e.dataset.cdown || "0", 10) - 1;
        if (v <= parseInt(e.dataset.start, 10) - 75) v = parseInt(e.dataset.start, 10);
        e.dataset.cdown = String(v);
        e.textContent =
          String(Math.floor(v / 60)).padStart(2, "0") + ":" + String(v % 60).padStart(2, "0");
      });
    }, 1000),
  );

  /* ---------- mock screen island scale ---------- */
  const sizeIsland = () => {
    const si = $(".screen-inner");
    if (si) si.style.setProperty("--iscale", (si.clientWidth / 1512).toFixed(4));
  };
  sizeIsland();
  window.addEventListener("resize", sizeIsland, { passive: true });

  /* ---------- dock: magnification + app actions ---------- */
  const dock = $("#dock");
  let reelTimer: ReturnType<typeof setTimeout> | null = null;
  const stopReel = () => {
    if (reelTimer) clearTimeout(reelTimer);
  };
  if (dock) {
    const dicons = $$(".dicon") as HTMLElement[];
    if (!reduced && window.matchMedia("(hover: hover)").matches) {
      const DBASE = 50;
      const DMAX = 82;
      const DR = 160;
      let rest: { left: number; width: number; centers: number[] } | null = null;
      let over = false;
      let rafId: number | null = null;
      const targets = dicons.map(() => DBASE);
      const cur = targets.slice();
      const captureRest = () => {
        const dr = dock.getBoundingClientRect();
        rest = {
          left: dr.left,
          width: dr.width,
          centers: dicons.map((ic) => {
            const r = ic.getBoundingClientRect();
            return r.left + r.width / 2;
          }),
        };
      };
      const dockTick = () => {
        let settled = true;
        for (let i = 0; i < dicons.length; i++) {
          cur[i] += (targets[i] - cur[i]) * 0.28;
          if (Math.abs(targets[i] - cur[i]) > 0.1) settled = false;
          else cur[i] = targets[i];
          dicons[i].style.width = cur[i].toFixed(2) + "px";
        }
        if (!settled || over) rafId = requestAnimationFrame(dockTick);
        else {
          rafId = null;
          if (targets.every((t) => t === DBASE)) {
            dicons.forEach((ic) => (ic.style.width = ""));
            rest = null;
          }
        }
      };
      const ensureTick = () => {
        if (rafId === null) rafId = requestAnimationFrame(dockTick);
      };
      const onMove = (e: MouseEvent) => {
        if (!rest) captureRest();
        const live = dock.getBoundingClientRect();
        const mx = rest!.left + (e.clientX - live.left) * (rest!.width / live.width);
        for (let i = 0; i < dicons.length; i++) {
          const d = Math.abs(mx - rest!.centers[i]);
          targets[i] =
            d >= DR ? DBASE : DBASE + (DMAX - DBASE) * ((1 + Math.cos((Math.PI * d) / DR)) / 2);
        }
        over = true;
        ensureTick();
      };
      const onLeaveDock = () => {
        over = false;
        for (let i = 0; i < targets.length; i++) targets[i] = DBASE;
        ensureTick();
      };
      dock.addEventListener("mousemove", onMove);
      dock.addEventListener("mouseleave", onLeaveDock);
      disposers.push(() => {
        dock.removeEventListener("mousemove", onMove);
        dock.removeEventListener("mouseleave", onLeaveDock);
        if (rafId !== null) cancelAnimationFrame(rafId);
      });
    }
    const appActions: Record<string, () => void> = {
      music: () => go("music"),
      facetime: () => go("call"),
      notes: () => go("transcribe"),
      finder: () => $("#tray")?.scrollIntoView({ behavior: "smooth" }),
      safari: () => $("#skins")?.scrollIntoView({ behavior: "smooth" }),
      notchly: () => {
        stopReel();
        let i = 0;
        const step = () => {
          setState(ORDER[i]);
          if (++i < ORDER.length) reelTimer = setTimeout(step, 1100);
        };
        step();
      },
    };
    const onDockClick = (e: Event) => {
      const b = (e.target as HTMLElement).closest(".dicon") as HTMLElement | null;
      if (!b) return;
      b.classList.add("run");
      b.classList.remove("bounce");
      void b.offsetWidth;
      b.classList.add("bounce");
      appActions[b.dataset.app || ""]?.();
    };
    dock.addEventListener("click", onDockClick);
    disposers.push(() => dock.removeEventListener("click", onDockClick));
  }

  /* ---------- scroll-driven hero choreography ---------- */
  const mbpTrack = $("#mbpTrack");
  const mbp = $("#demo");
  const hero = $("header");
  const navEl = $("nav.nb-nav");
  const dtEl = $("#darkTag");
  const desktop = !window.matchMedia("(max-width: 720px)").matches;
  const G = { trackTop: 0, trackH: 1, mbpH: 0, navBot: 64, dtTop: 0, dtH: 0 };
  const VW: Record<string, string | boolean | undefined> = {};
  const setVar = (el: HTMLElement, k: string, v: string) => {
    if (VW[k] !== v) {
      VW[k] = v;
      el.style.setProperty(k, v);
    }
  };
  const measureHero = () => {
    const y = window.scrollY;
    if (mbpTrack) {
      const r = mbpTrack.getBoundingClientRect();
      G.trackTop = r.top + y;
      G.trackH = r.height;
    }
    if (mbp) G.mbpH = mbp.offsetHeight;
    if (navEl) G.navBot = navEl.getBoundingClientRect().bottom;
    if (dtEl) {
      const dr = dtEl.getBoundingClientRect();
      G.dtTop = dr.top + y;
      G.dtH = dr.height;
    }
  };
  const applyHero = (hbY: number) => {
    if (!mbpTrack || !hero) return;
    const vh = window.innerHeight;
    const y = window.scrollY;
    const trackTop = G.trackTop - y;
    const pinY = Math.max(120, G.trackTop);
    const hb = clamp01(hbY / Math.max(180, pinY * 0.42));
    setVar(hero, "--hb", hb.toFixed(3));
    const veiled = hb > 0.97;
    if (VW.veil !== veiled) {
      VW.veil = veiled;
      hero.classList.toggle("veiled", veiled);
    }
    const db = clamp01(y / pinY);
    setVar(mbpTrack, "--db", db.toFixed(3));
    const total = G.trackH - vh;
    const pt = total > 0 ? clamp01(-trackTop / total) : 1;
    const sp = clamp01((pt - 0.05) / 0.7);
    const idx = Math.min(ORDER.length - 1, Math.floor(sp * ORDER.length));
    if (ORDER[idx] !== current) go(ORDER[idx]);
    const fb = clamp01((pt - 0.78) / 0.19);
    setVar(mbpTrack, "--fb", fb.toFixed(3));
    if (navEl) {
      let onDark = fb > 0.96 && G.trackTop + G.trackH - y > 80;
      if (dtEl) {
        const dtT = G.dtTop - y;
        onDark = onDark || (dtT < 80 && dtT + G.dtH > 80);
      }
      if (latch.dtWhite) onDark = false;
      if (latch.accDark) onDark = true;
      if (VW.onDark !== onDark) {
        VW.onDark = onDark;
        navEl.classList.toggle("on-dark", onDark);
      }
    }
    const fillH = vh * 0.28;
    const dockY = vh + 14 - (vh * 0.07 + G.mbpH);
    const my = db * dockY + fb * (96 - fillH);
    setVar(mbpTrack, "--my", my.toFixed(1) + "px");
  };
  let smoothY = window.scrollY;
  let running = false;
  let rafScroll = 0;
  const frame = () => {
    const realY = window.scrollY;
    smoothY += (realY - smoothY) * 0.16;
    if (Math.abs(realY - smoothY) < 0.35) smoothY = realY;
    applyHero(smoothY);
    if (smoothY !== realY) rafScroll = requestAnimationFrame(frame);
    else running = false;
  };
  const kick = () => {
    stopReel();
    if (!running) {
      running = true;
      rafScroll = requestAnimationFrame(frame);
    }
  };
  if (mbpTrack && mbp && !reduced && desktop) {
    window.addEventListener("scroll", kick, { passive: true });
    const onRz = () => {
      measureHero();
      smoothY = window.scrollY;
      applyHero(smoothY);
    };
    window.addEventListener("resize", onRz, { passive: true });
    window.addEventListener("load", onRz, { once: true });
    measureHero();
    applyHero(window.scrollY);
    disposers.push(() => {
      window.removeEventListener("scroll", kick);
      window.removeEventListener("resize", onRz);
      cancelAnimationFrame(rafScroll);
    });
  }

  /* ---------- phone: endless slow reel ---------- */
  if (mbpTrack && mbp && !reduced && !desktop) {
    let mReel = 2;
    const mStep = () => {
      if (!document.hidden) {
        go(ORDER[mReel]);
        mReel = (mReel + 1) % ORDER.length;
      }
      reelTimer = setTimeout(mStep, 2600);
    };
    reelTimer = setTimeout(mStep, 2600);
    disposers.push(stopReel);
  }

  /* ---------- hero wallpaper scrub (frames optional; poster fallback) ---------- */
  if (mbpTrack && !reduced && desktop) {
    const screen = $(".screen-inner");
    const canvas = $("#hero-canvas") as HTMLCanvasElement | null;
    if (screen && canvas) {
      const ctx = canvas.getContext("2d");
      const N = 181;
      const SW = 1920;
      const SH = 1080;
      const frames: (HTMLImageElement | undefined)[] = new Array(N);
      let ready = false;
      let started = false;
      let cw = 0;
      let ch = 0;
      let hcur = -1;
      let trackTop = 0;
      let trackH = 1;
      const pad = (n: number) => ("00" + n).slice(-3);
      const probe = (url: string) =>
        fetch(url, { method: "HEAD" })
          .then((r) => r.ok)
          .catch(() => false);
      const preload = () => {
        if (started) return;
        started = true;
        /* the CSS gradient wallpaper is live immediately; the frame sequence is
           purely optional. Probe before bulk-loading so a missing sequence never
           produces 404 noise, and paint frames only once the full set exists. */
        const rest = () => {
          probe("/nb/media/hero/f_002.webp").then((ok) => {
            if (!ok) return;
            probe("/nb/media/hero/f_001.webp").then((first) => {
              if (!first) return;
              for (let i = 0; i < N; i++) {
                const im = new Image();
                im.decoding = "async";
                im.src = `/nb/media/hero/f_${pad(i + 1)}.webp`;
                frames[i] = im;
              }
              ready = true;
              hcur = -1;
            });
          });
        };
        if (document.readyState === "complete") setTimeout(rest, 60);
        else window.addEventListener("load", () => setTimeout(rest, 250), { once: true });
      };
      const hMeasure = () => {
        const r = mbpTrack.getBoundingClientRect();
        trackTop = r.top + window.scrollY;
        trackH = r.height;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.round(screen.clientWidth * dpr);
        const h = Math.round(screen.clientHeight * dpr);
        if (w && h && (w !== cw || h !== ch)) {
          cw = w;
          ch = h;
          canvas.width = w;
          canvas.height = h;
          hcur = -1;
        }
      };
      const drawFrame = (idx: number) => {
        const im = frames[idx];
        if (!im || !cw || !ctx) return;
        if (!(im.complete && im.naturalWidth)) return;
        const s = Math.max(cw / SW, ch / SH);
        ctx.drawImage(im, (cw - SW * s) / 2, (ch - SH * s) / 2, SW * s, SH * s);
        hcur = idx;
      };
      const renderC = () => {
        if (!ready && frames[0]?.complete && frames[0].naturalWidth) ready = true;
        if (!ready) return;
        const total = trackH - window.innerHeight;
        const p = total > 0 ? clamp01((window.scrollY - trackTop) / total) : 0;
        const idx = Math.round(p * (N - 1));
        if (idx !== hcur) drawFrame(idx);
      };
      let hTick = false;
      const onScrollC = () => {
        if (hTick) return;
        hTick = true;
        requestAnimationFrame(() => {
          hTick = false;
          renderC();
        });
      };
      window.addEventListener("scroll", onScrollC, { passive: true });
      const onRzC = () => {
        hMeasure();
        renderC();
      };
      window.addEventListener("resize", onRzC, { passive: true });
      window.addEventListener("load", onRzC, { once: true });
      hMeasure();
      preload();
      renderC();
      disposers.push(() => window.removeEventListener("scroll", onScrollC));
    }
  }

  return () => {
    alive.v = false;
    ivals.forEach(clearInterval);
    disposers.forEach((d) => d());
  };
}
