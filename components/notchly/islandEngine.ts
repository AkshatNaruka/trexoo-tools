/* Island engine helpers: chip/card rendering, width fitting and looping demos. */
import { STATES, setMotion } from "./islandKit";
import type { StateName } from "./islandKit";
import { CARDS, ELL } from "./islandCards";

/* Cross-driver latches: the dark tagline's white wash and the accordion's black
   fill tell the hero scrub whether the fixed nav is floating over a dark surface. */
export const latch = { dtWhite: false, accDark: false };

/* Self-measuring chip width: grow the island so BOTH flanks fully contain
   their content plus the outer inset (flanks stay equal, notch centered) */
export function fitChipWidth(isl: HTMLElement, baseW: number) {
  const wrap = isl.querySelector<HTMLElement>(".chipwrap");
  if (!wrap) return;
  const fls = wrap.querySelectorAll<HTMLElement>(".flank");
  if (fls.length < 2) return;
  const m = document.createElement("div");
  m.style.cssText =
    "position:absolute;left:-9999px;top:0;visibility:hidden;pointer-events:none;display:inline-flex;align-items:center;white-space:nowrap;font-size:12px;font-weight:600";
  isl.appendChild(m);
  const scale = isl.offsetWidth ? isl.getBoundingClientRect().width / isl.offsetWidth : 1;
  let need = 0;
  const needs: number[] = [];
  fls.forEach((f) => {
    m.innerHTML = f.innerHTML;
    const w = m.getBoundingClientRect().width / (scale || 1);
    needs.push(w);
    need = Math.max(need, w);
  });
  isl.removeChild(m);
  if (!need) return;
  fls[0].style.minWidth = Math.ceil(needs[0] + 12) + "px";
  fls[1].style.minWidth = Math.ceil(needs[1] + 12) + "px";
  const total = Math.ceil(need * 2 + 160 + 8 + 10 + 24);
  if (total > baseW) isl.style.minWidth = total + "px";
}

export function fillRing(rf: Element | null | undefined, delay = 300) {
  if (!rf) return;
  const el = rf as SVGElement;
  setTimeout(() => {
    el.style.strokeDashoffset = (51.84 * 0.13).toFixed(2);
  }, delay);
}

export function chipHTML(name: StateName): string {
  const st = STATES[name] ?? STATES.media;
  return (
    `<div class="chipwrap"><div class="flank">${st.l}</div><div class="notchgap"></div><div class="flank">${st.r}</div></div>` +
    (st.extra || "")
  );
}

export function cardHTML(name: StateName): string {
  const c = CARDS[name];
  return c ? `<div class="cardwrap">${ELL}${c.html}</div>` : "";
}

function loopIsland(name: StateName, scale: number): string {
  const st = STATES[name] ?? STATES.media;
  const card = CARDS[name] ? cardHTML(name) : "";
  return `<div class="island bloop st-${name}" style="--iscale:${scale};min-width:${st.w}px;height:${st.h || 38}px" aria-hidden="true"><span class="camera"></span>${chipHTML(name)}${card}</div>`;
}

function staticIsland(name: StateName, open: boolean, scale: number): string {
  const st = STATES[name] ?? STATES.media;
  const c = CARDS[name];
  const w = open ? c!.w : st.w;
  const h = open ? c!.h : st.h || 38;
  const inner = open ? `<div class="cardwrap">${ELL}${c!.html}</div>` : chipHTML(name);
  return `<div class="island bstatic st-${name}${open ? " open" : ""}" style="--iscale:${scale};min-width:${w}px;height:${h}px" aria-hidden="true"><span class="camera"></span>${inner}</div>`;
}

/* notch -> chip -> card -> chip -> (loop); pauses while offscreen */
export function runLoop(
  el: HTMLElement,
  name: StateName,
  delay: number,
  noCard: boolean,
) {
  const st = STATES[name] ?? STATES.media;
  const c = CARDS[name];
  const seq =
    c && !noCard
      ? [
          { m: "notch", hold: 1500 },
          { m: "chip", hold: 2200 },
          { m: "card", hold: 4200 },
          { m: "chip", hold: 1800 },
        ]
      : [
          { m: "notch", hold: 1800 },
          { m: "chip", hold: 3200 },
        ];
  let i = -1;
  let t: ReturnType<typeof setTimeout> | null = null;
  let paused = false;
  function step() {
    if (paused || !t) return;
    i = (i + 1) % seq.length;
    const ph = seq[i] as { m: string; hold: number };
    setMotion(el, ph.m === "card" ? "open" : el.classList.contains("open") ? "close" : "swap");
    el.classList.toggle("asnotch", ph.m === "notch");
    el.classList.toggle("open", ph.m === "card");
    if (ph.m === "notch") {
      el.style.minWidth = "160px";
      el.style.height = "34px";
    } else if (ph.m === "chip") {
      el.style.minWidth = st.w + "px";
      el.style.height = (st.h || 38) + "px";
      fitChipWidth(el, st.w);
    } else if (c) {
      el.style.minWidth = c.w + "px";
      el.style.height = c.h + "px";
    }
    t = setTimeout(step, ph.hold);
  }
  t = setTimeout(step, 1200 + delay);
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting) {
        if (paused) {
          paused = false;
          t = setTimeout(step, 500);
        }
      } else {
        paused = true;
        if (t) clearTimeout(t);
        t = setTimeout(step, 0);
        clearTimeout(t);
      }
    });
  });
  io.observe(el);
}

export function mountBislands(reduced: boolean) {
  const biFits: { el: HTMLElement; name: StateName; base: number }[] = [];
  document.querySelectorAll<HTMLElement>("[data-bi]").forEach((el, i) => {
    const rawName = el.dataset.bi!.split(":")[0] as StateName;
    const name: StateName = STATES[rawName] ? rawName : "media";
    const scale = parseFloat(el.dataset.scale || "0.62");
    if (reduced) {
      el.innerHTML = staticIsland(name, !!CARDS[name] && !el.dataset.nocard, scale);
    } else {
      el.innerHTML = loopIsland(name, scale);
      const isl = el.querySelector<HTMLElement>(".island");
      if (isl) {
        runLoop(isl, name, i * 650, !!el.dataset.nocard);
        fillRing(isl.querySelector(".rfill"), 400);
      }
    }
    const bIsl = el.querySelector<HTMLElement>(".island");
    if (bIsl) fitChipWidth(bIsl, STATES[name].w);
    if (el.closest("#skins")) biFits.push({ el, name, base: scale });
  });
  function fitBislands() {
    biFits.forEach((f) => {
      const isl = f.el.querySelector<HTMLElement>(".island");
      if (!isl) return;
      const W = f.el.clientWidth;
      if (!W) return;
      const chipW = STATES[f.name].w;
      const maxW = Math.max(chipW, CARDS[f.name]?.w || 0);
      const s = Math.min(f.base, (0.72 * W) / chipW, (W - 24) / maxW);
      isl.style.setProperty("--iscale", s.toFixed(3));
    });
  }
  if (biFits.length) {
    fitBislands();
    window.addEventListener("resize", fitBislands, { passive: true });
  }
}
