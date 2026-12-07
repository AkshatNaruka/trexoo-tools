/* Expanded island cards. Sizes + layouts mirror the app source constants. */
import { sfTimer, sfVideo, mic, micRed, rulerSVG, pageThumb, avat } from "./islandKit";
import type { StateName } from "./islandKit";

export interface CardState {
  w: number;
  h: number;
  html: string;
}

export const ELL = '<span class="ell">···</span>';

export const CARDS: Partial<Record<StateName, CardState>> = {
  media: {
    w: 400,
    h: 184,
    html:
      '<div style="padding:2px 0 12px;height:100%;box-sizing:border-box;display:flex;flex-direction:column">' +
      '<div style="display:flex;align-items:center;gap:10px">' +
      '<span class="artwork" style="width:48px;height:48px;border-radius:11.5px;box-shadow:0 4px 16px rgba(0,0,0,.5)"></span>' +
      '<div style="flex:1;min-width:0"><div style="font-size:14px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Starlight</div><div style="font-size:11px;font-weight:500;color:rgba(255,255,255,.58);margin-top:2px">Midnight Drive</div></div>' +
      "</div>" +
      '<span style="flex:1;min-height:8px"></span>' +
      '<div style="display:flex;align-items:center;gap:7px;height:12px">' +
      '<span class="mono rnd" style="font-size:10px;font-weight:500;color:rgba(255,255,255,.46)">1:24</span>' +
      '<span style="flex:1;height:5px;border-radius:2.5px;background:rgba(255,255,255,.13);overflow:hidden"><i style="display:block;width:38%;height:100%;border-radius:2.5px;background:linear-gradient(90deg,rgba(122,171,199,.72),rgb(122,171,199))"></i></span>' +
      '<span class="mono rnd" style="font-size:10px;font-weight:500;color:rgba(255,255,255,.46)">-2:26</span>' +
      "</div>" +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px">' +
      '<span style="width:28px;display:flex;justify-content:center"><svg width="15" height="13" viewBox="0 0 18 15" fill="rgba(255,255,255,.34)"><path d="M0 4h3.5L7 8.5 10.5 13H14v3l4-4-4-4v3h-2.5L8 6.5 4.5 2H0zM10.6 5.6 12.5 3H14V6l4-4-4-4v3h-3.5L8.8 3.3z" transform="translate(0 1)"/></svg></span>' +
      '<span style="flex:1"></span>' +
      '<span style="display:flex;align-items:center;gap:8px">' +
      '<span style="width:32px;display:flex;justify-content:center"><svg width="18" height="13" viewBox="0 0 22 16" fill="rgba(255,255,255,.92)"><path d="M10 8 21 1v14zM0 1h2.6v14H0z"/></svg></span>' +
      '<span style="width:38px;display:flex;justify-content:center"><svg width="17" height="21" viewBox="0 0 16 20" fill="#fff"><path d="M2 1h4v18H2zM10 1h4v18h-4z"/></svg></span>' +
      '<span style="width:32px;display:flex;justify-content:center"><svg width="18" height="13" viewBox="0 0 22 16" fill="rgba(255,255,255,.92)"><path d="M12 8 1 15V1zM19.4 1H22v14h-2.6z"/></svg></span>' +
      "</span>" +
      '<span style="flex:1"></span>' +
      '<span style="width:28px;display:flex;justify-content:center"><svg width="15" height="12" viewBox="0 0 17 14" fill="rgba(255,255,255,.38)"><path d="M2.5 0h12A2.5 2.5 0 0 1 17 2.5v6a2.5 2.5 0 0 1-2.5 2.5h-2.2L8.5 6.6 4.7 11H2.5A2.5 2.5 0 0 1 0 8.5v-6A2.5 2.5 0 0 1 2.5 0z"/><path d="M8.5 8.5 12.5 14h-8z"/></svg></span>' +
      "</div>" +
      "</div>",
  },
  home: {
    w: 420,
    h: 190,
    html:
      '<div style="display:flex;align-items:flex-start;gap:12px;height:100%;padding:0 4px;box-sizing:border-box">' +
      '<div style="flex:1;display:flex;flex-direction:column;gap:3px;min-width:0;height:100%">' +
      '<span class="whis">good morning</span>' +
      '<span style="display:flex;align-items:baseline;gap:4px"><b class="rnd mono" style="font-size:42px;font-weight:600;color:#fff;line-height:1">9:41</b><b class="rnd" style="font-size:14px;font-weight:700;color:rgba(255,255,255,.5)">AM</b></span>' +
      '<span style="font-size:11px;font-weight:500;color:rgba(255,255,255,.5);white-space:nowrap">Friday, Jul 11 <b style="color:rgba(255,255,255,.3);font-weight:500">·</b> <svg width="11" height="9" viewBox="0 0 14 10" fill="rgba(255,255,255,.5)" style="display:inline;vertical-align:-1px"><path d="M4 9.5A3.5 3.5 0 0 1 3.6 2.6 4.4 4.4 0 0 1 12 3.9 2.9 2.9 0 0 1 11.4 9.5z"/></svg> 26°</span>' +
      '<span style="flex:1"></span>' +
      '<span style="display:flex;align-items:center;gap:6px;height:24px"><span style="width:22px;height:4px;border-radius:2px;background:rgba(255,255,255,.18);overflow:hidden;display:inline-block"><i style="display:block;width:87%;height:100%;border-radius:2px;background:rgba(255,255,255,.65)"></i></span><span class="mono" style="font-size:11px;font-weight:500;color:rgba(255,255,255,.5)">87%</span></span>' +
      "</div>" +
      '<div style="width:180px;flex:0 0 auto;display:flex;flex-direction:column;height:100%">' +
      '<span class="whis" style="padding-left:7px">up next</span>' +
      '<div style="padding:5px 7px;margin-top:4px">' +
      '<span style="display:flex;align-items:center;gap:6px"><i style="width:6px;height:6px;border-radius:50%;background:#4DA3FF"></i><b style="font-size:13px;font-weight:600;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Design Review</b></span>' +
      '<span class="mono" style="display:block;font-size:11px;font-weight:500;color:rgba(255,255,255,.5);padding-left:12px;margin-top:3px">in 2 min · 9:43</span>' +
      `<span class="bp sm" style="background:#30D158;color:#fff;margin-left:12px;margin-top:3px;min-width:44px">${sfVideo(10, "#fff")}Join</span>` +
      "</div>" +
      '<span style="flex:1"></span>' +
      '<span style="display:flex;gap:5px;padding-left:7px;align-items:center">' +
      `<span class="qact rnd">${sfTimer(11, "rgba(255,255,255,.85)")}Focus</span>` +
      `<span class="qact">${mic(11, "rgba(255,255,255,.85)")}</span>` +
      '<span class="qact"><svg width="12" height="10" viewBox="0 0 14 12" fill="rgba(255,255,255,.85)"><path d="M0 7h3.5l1 2h5l1-2H14v3.6A1.4 1.4 0 0 1 12.6 12H1.4A1.4 1.4 0 0 1 0 10.6zM1.5 0h11L14 5.5h-3.8l-1 2H4.8l-1-2H0z"/></svg><b class="rnd mono" style="font-weight:600">60</b></span>' +
      "</span>" +
      "</div>" +
      "</div>",
  },
  timer: {
    w: 420,
    h: 232,
    html:
      '<div style="padding:6px 0 12px;height:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:12px">' +
      '<div style="display:flex;align-items:baseline"><span style="font-size:10px;font-weight:500;color:rgba(255,255,255,.4)">focus</span><span style="flex:1"></span><b class="rnd mono" data-cdown="2511" style="font-size:44px;font-weight:600;color:#fff;line-height:1">41:51</b></div>' +
      '<span style="display:block;height:5px;border-radius:2.5px;background:rgba(255,255,255,.13);overflow:hidden"><i style="display:block;width:46%;height:100%;border-radius:2.5px;background:linear-gradient(90deg,rgba(255,148,41,.72),#FF9429)"></i></span>' +
      `<div style="margin-top:4px;overflow:hidden">${rulerSVG(372, 42)}</div>` +
      '<span style="flex:1"></span>' +
      '<div style="display:flex;gap:10px;align-items:stretch">' +
      '<span class="bp" style="flex:1;background:#FF9429"><svg width="10" height="12" viewBox="0 0 10 12" fill="#fff"><rect x="0.5" y="0.5" width="3.2" height="11" rx="1"/><rect x="6.3" y="0.5" width="3.2" height="11" rx="1"/></svg>Pause</span>' +
      '<span class="bb" style="width:38px;justify-content:center"><svg width="13" height="13" viewBox="0 0 14 14" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.6" stroke-linecap="round"><path d="M12.5 7A5.5 5.5 0 1 1 8.6 1.7M8.6 1.7 8.6 4.6M8.6 1.7 5.7 1.7" transform="rotate(-40 7 7)"/></svg></span>' +
      "</div>" +
      "</div>",
  },
  transcribe: {
    w: 440,
    h: 234,
    html:
      '<div style="padding:0 0 14px;height:100%;box-sizing:border-box;display:flex;flex-direction:column">' +
      `<div style="display:flex;align-items:center;gap:8px">${micRed}` +
      '<b style="font-size:16px;font-weight:700;color:#fff">Transcribe</b><span style="flex:1"></span>' +
      '<span class="ctimer mono" data-timer="38" style="color:rgba(255,255,255,.58)">0:38</span></div>' +
      '<div style="display:flex;align-items:center;gap:5px;margin-top:8px"><i style="width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.35)"></i><span style="font-size:11px;font-weight:500;color:rgba(255,255,255,.58)">On device · nothing leaves this Mac</span></div>' +
      '<div class="ampcard" style="margin-top:12px"><span class="amp" data-amp="1" data-max="34" style="height:34px;width:100%;justify-content:space-between">' +
      Array.from({ length: 89 }, () => "<i></i>").join("") +
      "</span></div>" +
      '<div style="margin-top:10px;font-size:13px;font-weight:500;color:rgba(255,255,255,.88);min-height:50px">Go ahead</div>' +
      '<span style="flex:1"></span>' +
      '<div style="display:flex;gap:10px">' +
      '<span class="bp" style="flex:1;background:rgb(255,77,71)"><svg width="10" height="10" viewBox="0 0 10 10" fill="#fff"><rect width="10" height="10" rx="2"/></svg>Stop</span>' +
      '<span class="bb"><svg width="12" height="13" viewBox="0 0 12 13" fill="none" stroke="#fff" stroke-width="1.3"><rect x="3.5" y="0.7" width="8" height="9.6" rx="1.6"/><rect x="0.7" y="3" width="8" height="9.6" rx="1.6" fill="#000"/></svg>Copy</span>' +
      "</div>" +
      "</div>",
  },
  message: {
    w: 430,
    h: 264,
    html:
      '<div style="padding:2px 0 14px;height:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:8px">' +
      '<div style="flex:1;display:flex;flex-direction:column;gap:5px;overflow:hidden">' +
      '<div class="trow" style="position:relative"><i style="position:absolute;left:-12px;top:6px;bottom:6px;width:4px;border-radius:2px;background:#33C759"></i>' +
      avat(34, "P", "#33C759", true) +
      '<div style="flex:1;min-width:0"><div style="display:flex;align-items:baseline;gap:6px"><b style="font-size:12px;font-weight:700;color:#fff">Priya</b><span style="flex:1"></span><span style="font-size:10px;font-weight:500;color:rgba(255,255,255,.35)">now</span></div>' +
      '<div style="font-size:11px;font-weight:500;color:rgba(255,255,255,.58);margin-top:2px">Lunch tomorrow? That new ramen place near the office</div></div></div>' +
      '<div class="trow">' +
      avat(34, "AM", "#A336A8", true) +
      '<div style="flex:1;min-width:0"><div style="display:flex;align-items:baseline;gap:6px"><b style="font-size:12px;font-weight:700;color:#fff">Arjun Mehta</b><span style="flex:1"></span><span style="font-size:10px;font-weight:500;color:rgba(255,255,255,.35)">4m</span></div>' +
      '<div style="font-size:11px;font-weight:500;color:rgba(255,255,255,.58);margin-top:2px">Sent the deck: take a look before the sync</div></div></div>' +
      '<div class="trow">' +
      avat(34, "MC", "#0A84FF", true) +
      '<div style="flex:1;min-width:0"><div style="display:flex;align-items:baseline;gap:6px"><b style="font-size:12px;font-weight:700;color:#fff">Maya Chen</b><span style="flex:1"></span><span style="font-size:10px;font-weight:500;color:rgba(255,255,255,.35)">12m</span></div>' +
      '<div style="font-size:11px;font-weight:500;color:rgba(255,255,255,.58);margin-top:2px">Can you review the PR when you\u2019re free?</div></div></div>' +
      "</div>" +
      '<div style="display:flex;gap:8px;align-items:center">' +
      '<span style="flex:1;display:flex;align-items:center;gap:6px;height:33px;padding:0 12px;border-radius:16.5px;background:rgba(255,255,255,.09);box-shadow:inset 0 0 0 1px rgba(255,255,255,.10)"><svg width="11" height="10" viewBox="0 0 12 11" fill="rgba(255,255,255,.32)"><path d="M5 0 0 4.5 5 9V6c3.5 0 5.5 1.2 7 4-.3-4.5-2.8-7-7-7z"/></svg><span style="font-size:12px;font-weight:500;color:rgba(255,255,255,.35)">Reply to Priya…</span></span>' +
      '<span style="width:33px;height:33px;border-radius:50%;background:rgba(255,255,255,.09);display:flex;align-items:center;justify-content:center"><svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2" stroke-linecap="round"><path d="M1 1l8 8M9 1 1 9"/></svg></span>' +
      "</div>" +
      "</div>",
  },
  calendar: {
    w: 438,
    h: 264,
    html:
      '<div style="padding:0 18px 14px;height:100%;box-sizing:border-box;display:flex;flex-direction:column">' +
      '<div style="display:flex;align-items:flex-start"><div><div style="font-size:11px;font-weight:600;letter-spacing:.5px;color:#FF453A">FRIDAY</div><div style="font-size:30px;color:#fff;line-height:1.15">11</div></div><span style="flex:1"></span><span style="width:24px;height:24px;display:flex;align-items:center;justify-content:center;margin-right:-6px"><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.4" stroke-linecap="round"><path d="M10.5 6A4.5 4.5 0 1 1 9 2.6M9 0.5v2.6H6.4"/></svg></span></div>' +
      '<div style="display:flex;align-items:center;gap:12px;height:52px;margin-top:12px">' +
      '<i style="width:4px;height:40px;border-radius:2px;background:#4DA3FF"></i>' +
      '<div style="flex:1;min-width:0"><div class="mono" style="font-size:11px;font-weight:500;color:rgba(255,255,255,.58)">Now · ends 10:00 AM</div><div style="font-size:15px;font-weight:600;color:#fff;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Design Review</div></div>' +
      `<span class="bp" style="background:#30D158;height:22px;border-radius:11px;font-size:13px;padding:0 12px">${sfVideo(11, "#fff")}Join</span>` +
      "</div>" +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:12px">' +
      '<div style="display:flex;align-items:center;gap:10px;height:36px"><i style="width:4px;height:28px;border-radius:2px;background:#B859E6"></i><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;color:#fff">Sprint planning</div><div class="mono" style="font-size:11px;color:rgba(255,255,255,.58);margin-top:1px">11:30 AM – 12:00 PM</div></div><span class="bb sm">Join</span></div>' +
      '<div style="display:flex;align-items:center;gap:10px;height:36px"><i style="width:4px;height:28px;border-radius:2px;background:#38B86B"></i><div style="flex:1;min-width:0"><div style="font-size:13px;font-weight:600;color:#fff">1:1 with Sam</div><div class="mono" style="font-size:11px;color:rgba(255,255,255,.58);margin-top:1px">3:00 – 3:30 PM</div></div></div>' +
      "</div>" +
      "</div>",
  },
  tray: {
    w: 700,
    h: 306,
    html:
      '<div style="padding:0 18px 10px;height:100%;box-sizing:border-box;display:flex;flex-direction:column">' +
      '<div style="display:flex;align-items:center;gap:8px">' +
      '<span style="display:flex;align-items:center;gap:6px;height:26px;padding:0 9px;border-radius:13px;background:rgba(255,255,255,.07);width:190px;box-sizing:border-box"><svg width="10" height="10" viewBox="0 0 11 11" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.6"><circle cx="4.5" cy="4.5" r="3.5"/><path d="m7.2 7.2 3 3" stroke-linecap="round"/></svg><span style="font-size:12px;color:rgba(255,255,255,.35)">Search</span></span>' +
      '<span style="flex:1"></span>' +
      '<svg width="11" height="12" viewBox="0 0 12 13" fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1.3"><path d="M1 3h10M4.5 3V1.5h3V3M2.2 3l.7 8.4a1 1 0 0 0 1 .9h4.2a1 1 0 0 0 1-.9L9.8 3M4.7 5.5v4M7.3 5.5v4"/></svg>' +
      "</div>" +
      '<div style="display:flex;gap:6px;margin-top:8px">' +
      '<span class="pill24 on">All <b>28</b></span><span class="pill24">Texts <b>12</b></span><span class="pill24">Links <b>5</b></span><span class="pill24">Images <b>8</b></span><span class="pill24">Screenshots <b>3</b></span>' +
      "</div>" +
      '<div style="display:flex;align-items:center;margin-top:7px"><span style="font-size:10px;font-weight:600;color:rgba(255,255,255,.4)">Today</span></div>' +
      '<div style="display:flex;gap:10px;margin:4px -18px 0;padding:0 18px;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent);mask-image:linear-gradient(90deg,transparent,#000 6%,#000 94%,transparent)">' +
      '<div class="traycard" style="border-color:rgba(255,255,255,.38);border-width:2px"><div style="flex:1;background:linear-gradient(135deg,#c2410c,#f59e0b);position:relative"></div><div class="tfoot"><svg width="8" height="8" viewBox="0 0 14 14" fill="none" stroke="#5799FF" stroke-width="1.6"><rect x="1" y="1" width="12" height="12" rx="2.4"/><circle cx="7" cy="7" r="2.6"/></svg>2 min. ago<span style="flex:1"></span>1.2 MB</div></div>' +
      '<div class="traycard"><div style="flex:1;padding:10px;font-size:10px;color:rgba(255,255,255,.85);line-height:1.5;overflow:hidden">The notch hub keeps everything you copy: text, links, colors, files and screenshots, auto-tagged by type.</div><div class="tfoot"><svg width="8" height="8" viewBox="0 0 12 12" fill="#BFBFBF"><path d="M0 1h12v1.6H0zM0 4h12v1.6H0zM0 7h8v1.6H0z"/></svg>9 min. ago<span style="flex:1"></span></div></div>' +
      '<div class="traycard"><div style="flex:1;padding:10px;display:flex;flex-direction:column;gap:6px"><svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="#4DA3FF" stroke-width="1.7" stroke-linecap="round"><path d="M5.8 8.2 8.2 5.8M4 7 2.3 8.7a2.4 2.4 0 0 0 3.4 3.4L7.4 10.4M10 7l1.7-1.7a2.4 2.4 0 0 0-3.4-3.4L6.6 3.6"/></svg><b style="font-size:11px;font-weight:600;color:#fff">notchly.app</b><span style="font-size:10px;color:rgba(255,255,255,.45);line-height:1.4;word-break:break-all">https://notchly.app/#pricing</span></div><div class="tfoot"><svg width="9" height="9" viewBox="0 0 14 14" fill="none" stroke="#4DA3FF" stroke-width="1.8" stroke-linecap="round"><path d="M5.8 8.2 8.2 5.8M4 7 2.3 8.7a2.4 2.4 0 0 0 3.4 3.4L7.4 10.4M10 7l1.7-1.7a2.4 2.4 0 0 0-3.4-3.4L6.6 3.6"/></svg>24 min. ago<span style="flex:1"></span></div></div>' +
      '<div class="traycard"><div style="flex:1;background:#2997FF;position:relative"><b style="position:absolute;left:8px;bottom:8px;font-size:11px;font-weight:600;font-family:ui-monospace,monospace;color:#fff">#2997FF</b></div><div class="tfoot"><svg width="9" height="9" viewBox="0 0 14 14" fill="#B859E6"><path d="M7 .8a6.2 6.2 0 1 0 0 12.4c.9 0 1.4-.6 1.4-1.3 0-.4-.2-.7-.4-.9-.3-.3-.4-.6-.4-.9 0-.7.6-1.3 1.3-1.3h1.4c2 0 3.1-1.2 3.1-2.9C13.4 3 10.5.8 7 .8zM3.6 7.4a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm2.5-3.1a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm3.6.1a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></svg>1 hr. ago<span style="flex:1"></span></div></div>' +
      '<div class="traycard"><div style="flex:1;background:linear-gradient(160deg,#1e293b,#0f172a);display:flex;align-items:center;justify-content:center"><svg width="26" height="26" viewBox="0 0 26 26" fill="rgba(255,255,255,.9)"><circle cx="13" cy="13" r="12" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.6"/><path d="M10.5 8.5 18 13l-7.5 4.5z"/></svg></div><div class="tfoot"><svg width="10" height="8" viewBox="0 0 16 12" fill="#FF5C52"><rect x="0" y="0" width="11" height="12" rx="3"/><path d="M12 4.2 15.2 2c.4-.3 .8 0 .8 .5v7c0 .5-.4 .8-.8 .5L12 7.8z"/></svg>2 hr. ago<span style="flex:1"></span>18 MB</div></div>' +
      "</div>" +
      "</div>",
  },
  call: {
    w: 430,
    h: 192,
    html:
      '<div style="padding:0 0 16px;height:100%;box-sizing:border-box;display:flex;flex-direction:column">' +
      '<div style="display:flex;align-items:center;gap:11px">' +
      '<img src="/nb/icons/zoom.png" alt="" style="width:38px;height:38px;display:block">' +
      '<div style="flex:1;min-width:0"><div style="font-size:15px;font-weight:700;color:#fff">Design Sync</div><div style="font-size:11px;font-weight:500;color:rgba(255,255,255,.58);margin-top:2px">Zoom · 4 in call</div></div>' +
      '<div style="text-align:right"><div class="ctimer mono" style="font-size:15px;color:rgba(255,255,255,.85)" data-timer="762">12:42</div><div data-onair="1" style="font-size:10px;font-weight:600;color:#FF453A;margin-top:3px;transition:opacity .3s">on air</div></div>' +
      "</div>" +
      '<span style="flex:1;min-height:10px"></span>' +
      '<div style="display:flex">' +
      `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><span class="ccirc" data-cmic="1" style="background:#fff;transition:background .3s">${mic(16, "#000")}</span><span data-cmiccap="1" style="font-size:10px;font-weight:500;color:rgba(255,255,255,.55)">Mute</span></div>` +
      `<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><span class="ccirc" style="background:#fff">${sfVideo(16, "#000")}</span><span style="font-size:10px;font-weight:500;color:rgba(255,255,255,.55)">Video</span></div>` +
      '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><span class="ccirc" style="background:rgba(255,255,255,.12)"><svg width="16" height="14" viewBox="0 0 16 14" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.4"><rect x="4" y="1" width="11" height="8.5" rx="1.8"/><path d="M1 4.5v6.7A1.8 1.8 0 0 0 2.8 13H12"/></svg></span><span style="font-size:10px;font-weight:500;color:rgba(255,255,255,.55)">Share</span></div>' +
      '<div style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px"><span class="ccirc" style="background:rgba(255,59,54,.92)"><svg width="18" height="15" viewBox="0 0 14 12" fill="#fff"><path d="M1 7.8C1 5 3.7 3 7 3s6 2 6 4.8c0 .8-.5 1.3-1.2 1.2l-2-.3c-.6-.1-1-.5-1-1.1v-.9c-1.2-.4-2.4-.4-3.6 0v.9c0 .6-.4 1-1 1.1l-2 .3C1.5 9.1 1 8.6 1 7.8z"/></svg></span><span style="font-size:10px;font-weight:500;color:rgba(255,255,255,.55)">Leave</span></div>' +
      "</div>" +
      "</div>",
  },
  browser: {
    w: 438,
    h: 296,
    html:
      '<div style="padding:0 0 12px;height:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:9px">' +
      '<div style="display:flex;align-items:center;gap:10px">' +
      '<img src="/nb/icons/safari.png" alt="" data-bicon="1" style="width:26px;height:26px;display:block;transition:opacity .25s">' +
      '<div style="flex:1;min-width:0"><div data-bname="1" style="font-size:14px;font-weight:700;color:#fff">Safari</div><div data-bdom="1" style="font-size:10px;font-weight:500;color:#298CFF;margin-top:1px;transition:color .3s">google.com</div></div>' +
      '<span style="font-size:10px;font-weight:600;color:rgba(255,255,255,.4)">12 tabs</span>' +
      "</div>" +
      '<div style="display:flex;gap:8px;flex:1;min-height:78px;align-items:center;justify-content:center">' +
      `<div class="tabcard" style="transform:scale(.9);opacity:.68;box-shadow:inset 0 0 0 1px rgba(255,255,255,.10)">${pageThumb("grid")}</div>` +
      `<div class="tabcard" data-btab="1" style="box-shadow:inset 0 0 0 2px rgba(41,140,255,.85);transition:box-shadow .3s">${pageThumb("search")}</div>` +
      `<div class="tabcard" style="transform:scale(.9);opacity:.68;box-shadow:inset 0 0 0 1px rgba(255,255,255,.10)">${pageThumb("shots")}</div>` +
      "</div>" +
      '<div style="display:flex;gap:8px;align-items:center">' +
      '<span class="bb" style="border-radius:11px;height:22px;font-size:13px"><svg width="10" height="10" viewBox="0 0 11 11" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round"><path d="M5.5 1v9M1 5.5h9"/></svg>New Tab</span>' +
      '<span style="flex:1"></span>' +
      '<span class="bb circ" style="height:22px;width:22px"><svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.4" stroke-linecap="round"><path d="M10.5 6A4.5 4.5 0 1 1 9 2.6M9 0.5v2.6H6.4"/></svg></span>' +
      '<span class="bb circ" style="height:22px;width:22px"><svg width="11" height="11" viewBox="0 0 14 14" fill="none" stroke="rgba(255,255,255,.9)" stroke-width="1.5" stroke-linecap="round"><path d="M5.8 8.2 8.2 5.8M4 7 2.3 8.7a2.4 2.4 0 0 0 3.4 3.4L7.4 10.4M10 7l1.7-1.7a2.4 2.4 0 0 0-3.4-3.4L6.6 3.6"/></svg></span>' +
      '<span class="bb circ" style="height:22px;width:22px"><svg width="9" height="11" viewBox="0 0 9 11" fill="#298CFF"><path d="M0 0h9v11L4.5 8 0 11z"/></svg></span>' +
      "</div>" +
      '<div style="display:flex;gap:6px;height:34px;align-items:center">' +
      '<span style="display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 7px;border-radius:15px;background:rgba(255,255,255,.06)"><span style="width:18px;height:18px;border-radius:4px;background:#f00;display:flex;align-items:center;justify-content:center"><svg width="9" height="7" viewBox="0 0 10 7" fill="#fff"><path d="M1 0l8 3.5L1 7z"/></svg></span></span>' +
      '<span style="display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 10px;border-radius:15px;background:rgba(255,255,255,.12)"><span style="width:18px;height:18px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center"><svg width="12" height="12" viewBox="0 0 16 16" fill="#181717"><path d="M8 0a8 8 0 0 0-2.5 15.6c.4.07.5-.18.5-.39v-1.4c-2.2.49-2.7-1.06-2.7-1.06-.36-.93-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.8.06 1.23.83 1.23.83.72 1.24 1.88.88 2.34.67.07-.52.28-.88.5-1.08-1.77-.2-3.64-.89-3.64-3.96 0-.87.31-1.59.83-2.15-.09-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.52.56.83 1.28.83 2.15 0 3.08-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.14.46.55.38A8 8 0 0 0 8 0z"/></svg></span><span><b style="display:block;font-size:10px;font-weight:600;color:#fff;line-height:1.2">GitHub</b><b data-bhost="1" style="display:block;font-size:10px;font-weight:500;color:rgba(41,140,255,.9);line-height:1.2;transition:color .3s">github.com</b></span></span>' +
      "</div>" +
      "</div>",
  },
};
