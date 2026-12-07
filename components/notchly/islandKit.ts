/* Island kit: glyph builders, motion curves and closed-chip templates.
   Every width mirrors the app's pt values (214pt notch base + per-side shoulders). */

export type StateName =
  | "home"
  | "media"
  | "music"
  | "timer"
  | "message"
  | "transcribe"
  | "tray"
  | "calendar"
  | "call"
  | "browser"
  | "airpods"
  | "privacy"
  | "locked";

export const CURVE_OPEN =
  "linear(0.0, 0.037, 0.1263, 0.242, 0.3663, 0.4874, 0.5982, 0.6949, 0.7763, 0.8424, 0.8945, 0.9343, 0.9637, 0.9845, 0.9985, 1.0074, 1.0124, 1.0147, 1.0151, 1.0144, 1.0129, 1.0111, 1.0092, 1.0074, 1.0057, 1.0043, 1.0032, 1.0022, 1.0014, 1.0009, 1.0005, 1.0002, 1)";
export const CURVE_CLOSE =
  "linear(0.0, 0.0238, 0.0816, 0.1582, 0.2431, 0.3294, 0.4129, 0.4909, 0.562, 0.6256, 0.6819, 0.731, 0.7736, 0.8101, 0.8412, 0.8677, 0.89, 0.9088, 0.9246, 0.9377, 0.9487, 0.9578, 0.9653, 0.9716, 0.9767, 0.9809, 0.9844, 0.9873, 0.9896, 0.9916, 0.9931, 0.9944, 1)";

export function setMotion(el: HTMLElement, kind: "open" | "close" | "swap") {
  if (kind === "open") {
    el.style.transitionDuration = ".63s";
    el.style.transitionTimingFunction = CURVE_OPEN;
  } else if (kind === "close") {
    el.style.transitionDuration = ".54s";
    el.style.transitionTimingFunction = CURVE_CLOSE;
  } else {
    el.style.transitionDuration = "";
    el.style.transitionTimingFunction = "";
  }
}

export function mic(sz: number, col: string) {
  return `<svg width="${sz * 0.86}" height="${sz}" viewBox="0 0 12 14" fill="${col}" aria-hidden="true"><rect x="3.5" y="0" width="5" height="8.4" rx="2.5"/><path d="M1 6.7a5 5 0 0 0 10 0" stroke="${col}" stroke-width="1.5" fill="none" stroke-linecap="round"/><rect x="5.25" y="11.4" width="1.5" height="2.4" rx=".75"/></svg>`;
}
export function sfTimer(sz: number, col: string) {
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 14 14" fill="none" stroke="${col}" stroke-width="1.6" aria-hidden="true"><circle cx="7" cy="8" r="5.2"/><path d="M7 8V5.2M5.5 1h3" stroke-linecap="round"/></svg>`;
}
export function sfVideo(w: number, col: string) {
  return `<svg width="${w}" height="${w * 0.75}" viewBox="0 0 16 12" fill="${col}" aria-hidden="true"><rect width="11" height="12" rx="3"/><path d="M12 4.2 15.2 2c.4-.3 .8 0 .8 .5v7c0 .5-.4 .8-.8 .5L12 7.8z"/></svg>`;
}
export const phoneDown =
  '<svg viewBox="0 0 14 12" fill="#FF453A" aria-hidden="true"><path d="M1 7.8C1 5 3.7 3 7 3s6 2 6 4.8c0 .8-.5 1.3-1.2 1.2l-2-.3c-.6-.1-1-.5-1-1.1v-.9c-1.2-.4-2.4-.4-3.6 0v.9c0 .6-.4 1-1 1.1l-2 .3C1.5 9.1 1 8.6 1 7.8z"/></svg>';
export function capsSVG(box: number) {
  return `<svg width="${box * 0.92}" height="${box}" viewBox="0 0 12 13" fill="rgba(255,255,255,.85)" aria-hidden="true"><path d="M6 0 1.2 4.8h2.6v3h4.4v-3h2.6zM3.8 9.4v1.8h4.4V9.4z"/></svg>`;
}
export function batterySVG(box: number) {
  return `<svg width="${box * 1.35}" height="${box}" viewBox="0 0 20 12" aria-hidden="true"><rect x="0.5" y="0.5" width="17" height="11" rx="3" fill="none" stroke="rgba(255,255,255,.45)"/><rect x="2" y="2" width="14" height="8" rx="1.8" fill="#30D158"/><path d="M19 4v4c1-.2 1.6-1 1.6-2S20 4.2 19 4z" fill="rgba(255,255,255,.45)"/></svg>`;
}
export function boltSVG(box: number) {
  return `<svg width="${box * 0.62}" height="${box}" viewBox="0 0 8 13" fill="#30D158" aria-hidden="true"><path d="M4.7 0 0 7.4h2.9L2.4 13 8 5.2H4.8z"/></svg>`;
}
export function checkSVG(box: number) {
  return `<svg width="${box}" height="${box}" viewBox="0 0 14 14" aria-hidden="true"><circle cx="7" cy="7" r="7" fill="#30D158"/><path d="M3.8 7.3l2.1 2.1 4.2-4.4" stroke="#000" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}

function ampHTML(n: number, max: number, fill?: boolean) {
  let s = `<span class="amp" data-amp="1" data-max="${max}"${
    fill ? ` style="height:${max}px;width:100%;justify-content:space-between"` : ""
  }>`;
  for (let i = 0; i < n; i++) s += "<i></i>";
  return s + "</span>";
}
const micRed = mic(14, "#FF453A");

function personSVG(sz: number) {
  return (
    `<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" aria-hidden="true">` +
    '<defs><clipPath id="pcl"><circle cx="12" cy="12" r="12"/></clipPath>' +
    '<linearGradient id="pbg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e8ddc9"/><stop offset=".6" stop-color="#d9cdb6"/><stop offset="1" stop-color="#b9c4a5"/></linearGradient></defs>' +
    '<g clip-path="url(#pcl)"><rect width="24" height="24" fill="url(#pbg)"/>' +
    '<path d="M2.2 24c.6-4.8 4.8-7.4 9.8-7.4s9.2 2.6 9.8 7.4z" fill="#3f4348"/>' +
    '<ellipse cx="12" cy="10.4" rx="4.6" ry="5.1" fill="#c99569"/>' +
    '<path d="M7.4 10.6C7 6.4 8.4 3.4 12.2 3.2c3 -.1 5 1.5 5 4.4 0 1 -.2 2.1-.5 3 -.1-.9-.5-1.7-1.2-2-1-.4-2.1-.6-3.3-.6-1.3 0-2.8.2-3.7.7-.5.4-.9.8-1.1 1.9z" fill="#221c17"/>' +
    '<circle cx="10.2" cy="10.4" r=".55" fill="#2a211a"/><circle cx="13.8" cy="10.4" r=".55" fill="#2a211a"/>' +
    "</g></svg>"
  );
}

function avat(sz: number, initials: string, tint: string, badge?: boolean) {
  return (
    `<span class="avat" style="width:${sz}px;height:${sz}px;font-size:${(sz * 0.36).toFixed(0)}px;background:linear-gradient(135deg,${tint}d9,${tint}80)">` +
    initials +
    (badge
      ? `<span class="bdg" style="background:${tint}"><svg width="55%" height="55%" viewBox="0 0 14 14" fill="#fff"><path d="M7 1.5c-3.3 0-6 2.2-6 4.9 0 1.7 1.1 3.3 2.8 4.2-.1.7-.5 1.4-1.1 1.9 1-.1 2-.5 2.8-1 .5.1 1 .2 1.5.2 3.3 0 6-2.2 6-4.9S10.3 1.5 7 1.5z"/></svg></span>`
      : "") +
    "</span>"
  );
}

function rulerSVG(width: number, value: number) {
  let s = `<svg width="${width}" height="58" viewBox="0 0 ${width} 58" aria-hidden="true">`;
  for (let m = 5; m <= 90; m++) {
    const x = width / 2 + (m - value) * 6.4;
    if (x < -14 || x > width + 14) continue;
    const major = m % 5 === 0;
    const fade = Math.max(0, 1 - Math.abs(x - width / 2) / (width / 2));
    const sel = Math.abs(x - width / 2) < 3.2;
    const h = major ? 30 : 19;
    s += `<line x1="${x.toFixed(1)}" y1="${56 - h}" x2="${x.toFixed(1)}" y2="56" stroke="${
      sel ? "#fff" : "#FF9429"
    }" stroke-width="${sel ? 3 : major ? 2 : 1.2}" opacity="${sel ? 1 : (0.22 + fade * 0.6).toFixed(2)}"/>`;
    if (major)
      s += `<text x="${x.toFixed(1)}" y="14" text-anchor="middle" font-size="13" font-weight="600" fill="#FF9429" opacity="${(
        0.3 +
        fade * 0.6
      ).toFixed(2)}">${m}</text>`;
  }
  return s + "</svg>";
}

function pageThumb(kind: "grid" | "search" | "shots") {
  let body: string;
  if (kind === "grid") {
    body =
      '<div style="flex:1;background:#1e1e1e;display:flex;flex-direction:column">' +
      '<div style="height:9px;background:#2c2c2c;display:flex;align-items:center;gap:3px;padding:0 5px"><i style="width:14px;height:3.5px;border-radius:2px;background:#0d99ff"></i><i style="width:10px;height:3.5px;border-radius:2px;background:#444"></i></div>' +
      '<div style="flex:1;display:flex"><div style="width:14px;background:#252525"></div>' +
      '<div style="flex:1;position:relative"><span style="position:absolute;left:12%;top:16%;width:34%;height:52%;border-radius:2px;background:#fff"></span><span style="position:absolute;left:54%;top:26%;width:26%;height:34%;border-radius:2px;background:#0d99ff"></span><span style="position:absolute;left:58%;top:70%;width:18%;height:16%;border-radius:2px;background:#ff7237"></span></div></div></div>';
  } else if (kind === "search") {
    body =
      '<div style="flex:1;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px">' +
      '<div style="display:flex;gap:1.5px"><i style="width:5px;height:5px;border-radius:50%;background:#4285F4"></i><i style="width:5px;height:5px;border-radius:50%;background:#EA4335"></i><i style="width:5px;height:5px;border-radius:50%;background:#FBBC05"></i><i style="width:5px;height:5px;border-radius:50%;background:#34A853"></i></div>' +
      '<span style="width:64%;height:9px;border-radius:5px;background:#f1f3f4;box-shadow:0 1px 3px rgba(0,0,0,.12)"></span>' +
      '<div style="display:flex;gap:4px"><span style="width:22px;height:6px;border-radius:2px;background:#f1f3f4"></span><span style="width:22px;height:6px;border-radius:2px;background:#f1f3f4"></span></div></div>';
  } else {
    body =
      '<div style="flex:1;background:#0f0f0f;padding:5px;display:flex;flex-direction:column;gap:3px">' +
      '<div style="display:flex;gap:3px;align-items:center"><i style="width:12px;height:8px;border-radius:2px;background:#f00"></i><span style="flex:1"></span><i style="width:5px;height:5px;border-radius:50%;background:#3ea6ff"></i></div>' +
      '<div style="flex:1;display:grid;grid-template-columns:1fr 1fr 1fr;gap:3px">' +
      '<span style="background:#272727;border-radius:2px"></span><span style="background:#3d3d3d;border-radius:2px"></span><span style="background:#272727;border-radius:2px"></span>' +
      '<span style="background:#332222;border-radius:2px"></span><span style="background:#272727;border-radius:2px"></span><span style="background:#2a3340;border-radius:2px"></span></div></div>';
  }
  return `<div style="position:absolute;inset:0;display:flex;flex-direction:column">${body}</div>`;
}

export interface ChipState {
  w: number;
  h?: number;
  l: string;
  r: string;
  extra?: string;
}

export const STATES: Record<StateName, ChipState> = {
  home: {
    w: 160,
    h: 34,
    l: '<i style="width:6px;height:6px;border-radius:50%;background:rgba(255,255,255,.18)"></i>',
    r: '<svg width="10" height="6" viewBox="0 0 10 6" fill="none" stroke="rgba(255,255,255,.32)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 1l4 4 4-4"/></svg>',
  },
  media: {
    w: 276,
    l: '<span class="artwork" aria-hidden="true"></span>',
    r: '<span class="wave" data-mediawave="1"><i></i><i></i><i></i><i></i><i></i></span>',
  },
  music: {
    w: 276,
    l: '<span class="artwork" aria-hidden="true"></span>',
    r: '<span class="wave" data-mediawave="1"><i></i><i></i><i></i><i></i><i></i></span>',
  },
  timer: {
    w: 296,
    l: `<span style="display:inline-flex">${sfTimer(13, "#FF9429")}</span>`,
    r: '<span class="ctimer mono" data-cdown="2511" style="margin-right:auto;margin-left:10px;color:#FF9429">41:51</span>',
  },
  message: {
    w: 276,
    l: `<span style="margin-right:auto;display:inline-flex">${personSVG(23)}</span>`,
    r: '<span style="margin-left:auto;display:inline-flex;align-items:center;gap:5px"><img src="/nb/icons/messages.png" style="width:19px;height:19px;display:block;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4))" alt=""><span class="mono rnd" style="font-size:11px;font-weight:700;color:rgba(255,255,255,.85)">2</span></span>',
  },
  transcribe: {
    w: 416,
    l: `<span style="display:inline-flex">${mic(12, "#FF453A")}</span><span class="ctimer mono" data-timer="38" style="margin-left:7px">0:38</span>`,
    r: ampHTML(20, 15),
  },
  tray: {
    w: 340,
    l: '<svg width="13" height="13" viewBox="0 0 15 15" fill="none" stroke="#fff" stroke-width="1.3" stroke-linecap="round"><path d="M2 5V3.2A1.2 1.2 0 0 1 3.2 2H5M10 2h1.8A1.2 1.2 0 0 1 13 3.2V5M13 10v1.8a1.2 1.2 0 0 1-1.2 1.2H10M5 13H3.2A1.2 1.2 0 0 1 2 11.8V10"/><circle cx="7.5" cy="7.5" r="2.3"/></svg><span style="margin-left:6px;font-size:11px;font-weight:600;color:rgba(255,255,255,.85)">Screenshot</span>',
    r: '<svg width="13" height="13" viewBox="0 0 15 15" fill="none" stroke="#5799FF" stroke-width="1.4" stroke-linecap="round"><path d="M2 5V3.2A1.2 1.2 0 0 1 3.2 2H5M10 2h1.8A1.2 1.2 0 0 1 13 3.2V5M13 10v1.8a1.2 1.2 0 0 1-1.2 1.2H10M5 13H3.2A1.2 1.2 0 0 1 2 11.8V10"/><circle cx="7.5" cy="7.5" r="2.3"/></svg>',
  },
  calendar: {
    w: 324,
    l: '<svg class="vidglyph" viewBox="0 0 16 12" fill="currentColor" aria-hidden="true"><rect x="0" y="0" width="11" height="12" rx="3"/><path d="M12 4.2 15.2 2c.4-.3 .8 0 .8 .5v7c0 .5-.4 .8-.8 .5L12 7.8z"/></svg><span class="meetnow">Now</span>',
    r: '<span class="joinpill">Join</span>',
  },
  call: {
    w: 436,
    l: '<img class="callicon" src="/nb/icons/zoom.png" alt=""><span class="ctimer mono" data-timer="762" style="margin-left:8px">12:42</span>',
    r: `<span class="cbtn" data-mictoggle="1">${micRed}</span><span class="cbtn" style="margin-left:12px">${phoneDown}</span>`,
  },
  browser: {
    w: 448,
    l: '<img src="/nb/icons/safari.png" alt="" data-bicon="1" style="width:18px;height:18px;display:block;transition:opacity .25s"><span data-bname="1" style="margin-left:7px;font-size:13px;font-weight:600;color:#fff">Safari</span>',
    r: '<span style="margin-right:auto;margin-left:10px;display:inline-flex;gap:4px"><span class="cbtn" style="width:24px"><svg width="7" height="11" viewBox="0 0 7 11" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"><path d="M5.5 1 1.5 5.5 5.5 10"/></svg></span><span class="cbtn" style="width:24px"><svg width="7" height="11" viewBox="0 0 7 11" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"><path d="M1.5 1 5.5 5.5 1.5 10"/></svg></span><span class="cbtn" style="width:24px"><svg width="11" height="11" viewBox="0 0 11 11" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="2" stroke-linecap="round"><path d="M5.5 1v9M1 5.5h9"/></svg></span></span>',
  },
  airpods: {
    w: 414,
    h: 70,
    l: `<span style="display:inline-flex;align-items:center;gap:3px;filter:drop-shadow(0 1px 2px rgba(0,0,0,.4))" aria-hidden="true"><svg width="11.3" height="14" viewBox="0 0 14.72 18.28" fill="rgba(255,255,255,.9)"><path d="M7.31 11.45v5.9c0 .61-.4.92-1 .92h-.77c-.6 0-1-.31-1-.92v-6.44a4.9 4.9 0 0 0 2.77.54zM9.69 3.54c.14.18.35.5.55.88a5.44 5.44 0 0 0-3.87 4.35c0 .61.11 1.15.31 1.62-1.28-.15-2.08-.46-2.81-.88C2.26 8.58.99 7.08.99 4.92.99 2.43 2.74 1.02 4.9 1a5.6 5.6 0 0 1 4.79 2.54z"/></svg><svg width="11.3" height="14" viewBox="0 0 14.68 18.28" fill="rgba(255,255,255,.9)" style="margin-top:2px"><path d="M10.12 17.35c0 .61-.39.93-1 .93h-.76c-.62 0-1.01-.32-1.01-.93v-5.9c1.18-.08 2.05-.27 2.77-.54zM13.67 4.92c0 2.16-1.27 3.66-2.87 4.59-.73.41-1.53.73-2.82.88.2-.47.31-1.01.31-1.62 0-1.98-1.62-3.99-3.87-4.35.2-.38.4-.7.55-.88A5.6 5.6 0 0 1 9.77 1c2.14.02 3.9 1.43 3.9 3.92z"/></svg></span>`,
    extra:
      '<div class="budstrip">' +
      '<span><svg width="11.3" height="14" viewBox="0 0 14.72 18.28" fill="rgba(255,255,255,.78)" aria-hidden="true"><path d="M7.31 11.45v5.9c0 .61-.4.92-1 .92h-.77c-.6 0-1-.31-1-.92v-6.44a4.9 4.9 0 0 0 2.77.54zM9.69 3.54c.14.18.35.5.55.88a5.44 5.44 0 0 0-3.87 4.35c0 .61.11 1.15.31 1.62-1.28-.15-2.08-.46-2.81-.88C2.26 8.58.99 7.08.99 4.92.99 2.43 2.74 1.02 4.9 1a5.6 5.6 0 0 1 4.79 2.54zM3.04 3.32c-.18.2-.17.49.03.65l1.46 1.21c.18.17.49.15.65-.05.17-.21.15-.5-.06-.66L3.69 3.25c-.2-.16-.5-.13-.65.07zM10.18 11.6a3.87 3.87 0 0 0 3.54-3.5 3.72 3.72 0 0 0-3.91-2.81 3.68 3.68 0 0 0-3.5 3.48 3.79 3.79 0 0 0 3.87 2.83zM10.65 10.12c-.27-.24-.12-.71.44-1.42.57-.7 1.03-.94 1.33-.68.26.23.11.71-.44 1.4-.59.7-1.05.94-1.33.7z"/></svg><b class="bpct">85%</b></span>' +
      '<span><svg width="16.9" height="13" viewBox="0 0 22.11 17.04" fill="rgba(255,255,255,.78)" aria-hidden="true"><path d="M5.92 17.03h10.27c4 0 5.92-1.91 5.92-5.89V6.5H16.06a1.53 1.53 0 0 1-1.09.72H7.15a1.53 1.53 0 0 1-1.09-.72H0v4.64c0 3.98 1.93 5.89 5.92 5.89zM11.05 10.95a.9.9 0 0 1-.89-.88.9.9 0 0 1 .89-.88.9.9 0 0 1 .9.88.9.9 0 0 1-.9.88zM0 5.62h6.04c.15-.45.58-.73 1.09-.73h7.83c.51 0 .94.28 1.08.73h6.04v-.32C22.08 1.74 19.97 0 16.16 0H5.92C2.12 0 0 1.74 0 5.3z"/></svg><b class="bpct">91%</b></span>' +
      '<span><svg width="11.3" height="14" viewBox="0 0 14.68 18.28" fill="rgba(255,255,255,.78)" aria-hidden="true"><path d="M10.12 17.35c0 .61-.39.93-1 .93h-.76c-.62 0-1.01-.32-1.01-.93v-5.9c1.18-.08 2.05-.27 2.77-.54zM13.67 4.92c0 2.16-1.27 3.66-2.87 4.59-.73.41-1.53.73-2.82.88.2-.47.31-1.01.31-1.62 0-1.98-1.62-3.99-3.87-4.35.2-.38.4-.7.55-.88A5.6 5.6 0 0 1 9.77 1c2.14.02 3.9 1.43 3.9 3.92zM10.98 3.25 9.54 4.46c-.2.17-.22.46-.06.66.16.2.47.22.66.06l1.44-1.15c.21-.16.23-.45.07-.66-.16-.2-.45-.23-.67-.12zM4.49 11.6c1.52 0 2.86-1.34 2.86-2.83 0-1.69-1.59-3.48-3.66-3.48C1.94 5.29.94 6.68.94 8.1c0 1.51 1.8 3.5 3.55 3.5zM4.01 10.12c-.28.24-.74 0-1.33-.7-.55-.69-.7-1.17-.44-1.4.3-.26.76-.02 1.33.68.56.71.71 1.18.44 1.42z"/></svg><b class="bpct">82%</b></span>' +
      "</div>",
    r: '<svg class="ring" viewBox="0 0 19 19" aria-hidden="true"><circle class="track" cx="9.5" cy="9.5" r="8.25" fill="none" stroke-width="2.5"/><circle class="rfill" cx="9.5" cy="9.5" r="8.25" fill="none" stroke-width="2.5" stroke-linecap="round" transform="rotate(-90 9.5 9.5)" stroke-dasharray="51.84" stroke-dashoffset="51.84"/></svg>',
  },
  privacy: {
    w: 284,
    l: `<svg width="13" height="10" viewBox="0 0 16 12" fill="#30D158"><rect x="0" y="0" width="11" height="12" rx="3"/><path d="M12 4.2 15.2 2c.4-.3 .8 0 .8 .5v7c0 .5-.4 .8-.8 .5L12 7.8z"/></svg><span style="margin-left:7px;display:inline-flex">${mic(11, "#FF9F0A")}</span>`,
    r: '<span style="font-size:11px;font-weight:600;color:#30D158">On</span>',
  },
  locked: {
    w: 300,
    l: '<svg width="10" height="12" viewBox="0 0 10 12" fill="rgba(255,255,255,.85)"><rect y="5" width="10" height="7" rx="2"/><path d="M2.5 5V3.5a2.5 2.5 0 0 1 5 0V5" stroke="rgba(255,255,255,.85)" stroke-width="1.5" fill="none"/></svg>',
    r: '<svg width="11" height="11" viewBox="0 0 12 12" fill="rgba(255,255,255,.85)"><circle cx="6" cy="6" r="2.6"/><path d="M6 0v1.8M6 10.2V12M0 6h1.8M10.2 6H12M1.8 1.8l1.3 1.3M8.9 8.9l1.3 1.3M10.2 1.8 8.9 3.1M3.1 8.9 1.8 10.2" stroke="rgba(255,255,255,.85)" stroke-width="1.2"/></svg><span class="mono" style="margin-left:5px;font-size:11px;font-weight:600;color:rgba(255,255,255,.85)">24°</span>',
  },
};

export const ORDER: StateName[] = [
  "home",
  "music",
  "timer",
  "message",
  "transcribe",
  "tray",
  "calendar",
  "call",
  "browser",
];
export const AUTO_OPEN: Partial<Record<StateName, number>> = { home: 1, call: 1, browser: 1 };

export { rulerSVG, pageThumb, avat, personSVG, micRed };
