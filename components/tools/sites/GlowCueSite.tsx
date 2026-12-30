"use client";

import React from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { curlCommandFor, downloadUrlFor } from "@/lib/downloads";
import { getProductBySlug, getProductFaqs } from "@/lib/products";

const PRICE = craftProductPrice("glowcue");
const PRODUCT = getProductBySlug("glowcue");

type Effect = "comet" | "knock" | "alarm" | "glow";

const EFFECT_CSS = `
.gc-line { fill: none; stroke-width: 4; stroke-linecap: round; }
.gc-comet { stroke-dasharray: 26 74; animation: gc-move 2.2s linear infinite; }
.gc-knock { animation: gc-knock 2.6s ease-in-out infinite; }
.gc-alarm { animation: gc-alarm 1.4s ease-in-out infinite; }
@keyframes gc-move { from { stroke-dashoffset: 26; } to { stroke-dashoffset: -74; } }
@keyframes gc-knock { 0%, 30%, 100% { opacity: 0.15; } 8%, 22% { opacity: 1; } 15% { opacity: 0.3; } }
@keyframes gc-alarm { 0%, 100% { opacity: 0.25; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) {
  .gc-comet, .gc-knock, .gc-alarm { animation: none; stroke-dasharray: none; opacity: 1; }
}
`;

/** The top of a MacBook screen with the outline around its notch. */
function NotchDemo({ color, effect, lights }: { color: string; effect: Effect; lights: string }) {
  const outline = "M100 0 V22 Q100 34 112 34 H208 Q220 34 220 22 V0";
  return (
    <div>
      <style>{EFFECT_CSS}</style>
      <svg viewBox="0 0 320 64" role="img" aria-label="Preview of the light around the notch" style={{ display: "block", width: "100%", borderRadius: 12, background: "#1b2133" }}>
        <rect width="320" height="26" fill="rgba(0,0,0,0.3)" />
        <path d={`${outline} Z`} fill="#000" />
        <path d={outline} className="gc-line" stroke={color} opacity={0.18} />
        <path
          d={outline}
          pathLength={100}
          className={`gc-line gc-${effect}`}
          stroke={color}
          style={{ filter: `drop-shadow(0 0 5px ${color})` }}
        />
      </svg>
      <p style={{ marginTop: 12, fontSize: 13, lineHeight: 1.5, color: "rgba(255,255,255,0.72)" }}>{lights}</p>
    </div>
  );
}

const code = (text: string) => (
  <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#a5f3fc", overflowWrap: "anywhere" }}>{text}</div>
);

const CONFIG: CraftPageConfig = {
  slug: "glowcue",
  name: "GlowCue",
  glyph: "◡",
  price: PRICE,
  downloadUrl: downloadUrlFor("glowcue"),
  terminalCommand: curlCommandFor("glowcue"),
  downloadNote: `Free preview mode included. Unlock Pro once for ${PRICE}, no subscription.`,
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f4f5f9",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#e8eaf2",
    "--brand": "#0891b2",
    "--brand-soft": "rgba(8, 145, 178, 0.14)",
    "--stage-glow-1": "rgba(34, 211, 238, 0.3)",
    "--stage-glow-2": "rgba(124, 92, 255, 0.26)",
    "--stage-bg-1": "#141433",
    "--stage-bg-2": "#0a0b1e",
  } as React.CSSProperties,
  eyebrow: "Status lights for your Mac",
  heroTitleMain: "Your agent needs you.",
  heroTitleSerif: "Your Mac shows it.",
  heroSub:
    "GlowCue lights up the edge of the notch, the keyboard, Caps Lock and MagSafe when Claude Code or Codex is working, finished or waiting for you.",
  heroNote: `macOS 13+ · Apple silicon · One-time ${PRICE} purchase, no subscription`,
  menubarLeft: ["Lights", "Cues", "Connections"],
  menubarStatus: "Working",
  windowTitle: "GlowCue",
  windowBadge: "Cues",
  heroStage: null,
  statementMain: "It waited ten minutes for one click.",
  statementSerif: "Next time you will see it from across the room.",
  statementDim: "No window to check. No sound to miss.",
  ticker: [
    `One-time purchase (${PRICE})`,
    "Claude Code",
    "Codex",
    "Any Terminal command",
    "Shortcuts",
    "12 effects",
    "Quiet hours",
  ],
  sceneEyebrow: "What you see",
  sceneTitleMain: "One glance,",
  sceneTitleSerif: "and you know.",
  sceneSub: "These are the starting colors. You can change the color, effect, speed and lights of every cue.",
  scenes: [
    {
      tag: "Working",
      eyebrow: "Busy",
      title: "A blue comet circles the notch.",
      detail: "Your agent is thinking or a command is running. With several agents, each gets its own part of the outline.",
      badge: "Working",
      preview: <NotchDemo color="#14D9F5" effect="comet" lights="Keyboard breathes slowly. Caps Lock blinks slowly. MagSafe blinks green." />,
    },
    {
      tag: "Needs you",
      eyebrow: "Waiting",
      title: "Two amber knocks, then a pause.",
      detail: "It asked a question or wants permission. The light stays until you answer or mark it as seen.",
      badge: "Needs you",
      preview: <NotchDemo color="#FFA51F" effect="knock" lights="Keyboard and Caps Lock knock twice. MagSafe blinks amber." />,
    },
    {
      tag: "Finished",
      eyebrow: "Done",
      title: "Green, then gone.",
      detail: "The work is complete. The light turns itself off after 8 seconds, or any time you choose.",
      badge: "Finished",
      preview: <NotchDemo color="#1FE07A" effect="glow" lights="Keyboard swells once more. Caps Lock flickers. MagSafe blinks green." />,
    },
    {
      tag: "Failed",
      eyebrow: "Problem",
      title: "Red, and hard to miss.",
      detail: "Something stopped. Caps Lock blinks SOS in Morse code, because it can.",
      badge: "Failed",
      preview: <NotchDemo color="#FF3B1F" effect="alarm" lights="Keyboard pulses. Caps Lock blinks SOS. MagSafe blinks amber fast." />,
    },
  ],
  ambientPill: "Quiet hours",
  ambientTitle: "Dark when you want it dark.",
  ambientSub: "Set the hours once. Every light stays off until morning.",
  ambientPrivacy: "Never reads your prompts, code or files",
  aboutIntroMain: "Your Mac already has lights.",
  aboutIntroSerif: "GlowCue gives them something to say.",
  aboutIntroTail: "Each one has its own switch, so use all four or only the notch.",
  bentoDarkTitle: "Your lights stay yours:",
  bentoDarkMuted: "the keyboard returns to your own level, and Caps Lock itself is never switched.",
  bentoToggleLabel: "Lights on",
  bentoTogglePillOff: "Off",
  bentoTogglePillOn: "On",
  bentoGlassLabel: "Lives in your menu bar",
  bentoStatBig: "4",
  bentoStatTitle: "Places to glow",
  bentoStatDesc: "Notch, keyboard backlight, Caps Lock and MagSafe.",
  bentoRows: [
    { label: "Notch effects", dots: 5, val: "12" },
    { label: "Built-in cues", dots: 4, val: "8" },
    { label: "Ready-made looks", dots: 3, val: "5" },
  ],
  bentoTiles: [
    { icon: "🎨", label: "Your Colors", hot: true },
    { icon: "🌙", label: "Quiet Hours" },
    { icon: "⌨️", label: "Terminal" },
    { icon: "🔗", label: "Shortcuts" },
  ],
  bentoNumBig: "0",
  bentoNumTitle: "Trials or subscriptions",
  bentoNumDesc: "Preview the lights free forever. Buy Pro once to unlock live agent hooks and hardware lights.",
  specs: [
    { v: "4", u: "lights", l: "Notch, keyboard backlight, Caps Lock and MagSafe, each with its own switch." },
    { v: "12", u: "effects", l: "Comet, breathe, heartbeat, knock, sweep and more, with your own colors and speed." },
    { v: "0", u: "% CPU", l: "Measured with nothing going on. Around 1 to 2% while the outline is moving." },
    { v: "0", u: "requests", l: "The app makes no network requests. Even your key is checked on your Mac." },
    { v: "13+", u: "macOS", l: "For Apple silicon Macs. Without a notch you get a short line at the top of the screen." },
    { v: "1", u: "payment", l: `${PRICE} for every Mac you own. No subscription.` },
  ],
  accordion: [
    {
      label: "Agents",
      eyebrow: "Claude Code and Codex",
      titleMain: "Connect with a switch.",
      titleSerif: "Disconnect the same way.",
      desc: "GlowCue adds its hooks beside the ones you already have and keeps a backup. Turning it off removes only its own.",
      preview: code("Claude Code: Needs you"),
    },
    {
      label: "Commands",
      eyebrow: "Terminal",
      titleMain: "Watch any command,",
      titleSerif: "then look away.",
      desc: "Put glowcue run in front of a build, test or download. You see when it finishes and whether it worked.",
      preview: code("glowcue run npm test"),
    },
    {
      label: "Your cues",
      eyebrow: "Make your own",
      titleMain: "Name it, color it,",
      titleSerif: "trigger it anywhere.",
      desc: "Add cues for your own scripts and Shortcuts, pick their lights, and drag them into the order that matters to you.",
      preview: code("glowcue signal tea-is-ready"),
    },
  ],
  stepsHeadMain: "Two minutes to set up.",
  stepsHeadSerif: "Then just glance.",
  steps: [
    { num: "01.", title: "Put GlowCue in Applications.", desc: "Open it and it settles into your menu bar. Test every cue visually in preview mode." },
    { num: "02.", title: "Connect your agents.", desc: "Switch on Claude Code or Codex. Codex asks you to trust the hooks once with /hooks." },
    { num: "03.", title: "Choose your lights.", desc: "Test each cue on your Mac. The MagSafe light needs a small helper, installed once with your password." },
    { num: "04.", title: "Look away.", desc: "Work on something else. Your Mac tells you when it is your turn." },
  ],
  faqs: PRODUCT ? getProductFaqs(PRODUCT).map((f) => ({ q: f.question, a: f.answer })) : [],
  priceDesc: "One payment for every Mac you own, with updates included.",
  priceFeats: [
    "Outline on three sides of the notch",
    "Keyboard, Caps Lock and MagSafe lights",
    "Claude Code and Codex connections",
    "Your own cues, colors and effects",
    "Terminal command and Shortcuts links",
    "Quiet hours and battery cues",
    "Free visual preview mode, Pro once unlocked",
  ],
  finalTitleMain: "Stop checking.",
  finalTitleSerif: "Start glancing.",
  footerEyebrow: "Status lights for your Mac",
  footerStatementMain: "Working, finished or waiting for you:",
  footerStatementDim: "notch, keyboard, Caps Lock and MagSafe",
  footerStatementTail: "show it at a glance.",
  siblingLinks: craftSiblingLinks(["notchly", "portpilot", "spaceex", "jsonlens"]),
};

export default function GlowCueSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
