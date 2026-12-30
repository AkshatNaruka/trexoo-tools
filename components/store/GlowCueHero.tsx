const HERO_STATES = [
  { id: "working", label: "Working", sub: "agent is thinking", color: "#14D9F5" },
  { id: "needs", label: "Needs you", sub: "waiting for your reply", color: "#FFA51F" },
  { id: "finished", label: "Finished", sub: "work is done", color: "#1FE07A" },
  { id: "failed", label: "Failed", sub: "something stopped", color: "#FF3B1F" },
];

const HERO_CSS = `
.gc-hero { width: 100%; aspect-ratio: 16 / 10; border-radius: 17px; overflow: hidden; background: #0b1020; }
.gc-hero svg { display: block; width: 100%; height: 100%; }
.gc-state { opacity: 0; animation: gc-cycle 12s infinite; }
.gc-state.s1 { animation-delay: 0s; }
.gc-state.s2 { animation-delay: -9s; }
.gc-state.s3 { animation-delay: -6s; }
.gc-state.s4 { animation-delay: -3s; }
@keyframes gc-cycle { 0%, 23% { opacity: 1; } 26%, 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
  .gc-state { animation: none; }
  .gc-state.s1 { opacity: 1; }
  .gc-state:not(.s1) { opacity: 0; }
}
`;

/** The notch with a glow that cycles through the four cue meanings. */
export default function GlowCueHero() {
  const notch = "M 405 0 V 20 Q 405 32 417 32 H 583 Q 595 32 595 20 V 0";
  return (
    <div
      className="gc-hero"
      role="img"
      aria-label="GlowCue: the notch glows cyan for Working, amber for Needs you, green for Finished and red for Failed. An arrow points from a handwritten label to the glow."
    >
      <style>{HERO_CSS}</style>
      <svg viewBox="0 0 1000 625" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="gc-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#101a33" />
            <stop offset="0.55" stopColor="#0a1022" />
            <stop offset="1" stopColor="#060913" />
          </linearGradient>
          <radialGradient id="gc-halo" cx="50%" cy="8%" r="62%">
            <stop offset="0" stopColor="#2b4a80" stopOpacity="0.38" />
            <stop offset="1" stopColor="#0a1022" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1000" height="625" fill="url(#gc-bg)" />
        <rect width="1000" height="625" fill="url(#gc-halo)" />

        <text x="48" y="74" fill="rgba(255,255,255,0.85)" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" fontSize="24" fontWeight="700" letterSpacing="0.2">GlowCue</text>
        <text x="48" y="102" fill="rgba(255,255,255,0.45)" fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" fontSize="16">Your notch, at a glance.</text>

        {HERO_STATES.map((state, i) => (
          <g key={state.id} className={`gc-state s${i + 1}`} style={{ color: state.color }}>
            <path d={notch} fill="none" stroke={state.color} strokeWidth="16" strokeLinecap="round" opacity="0.18" style={{ filter: `blur(6px)` }} />
            <path d={notch} fill="none" stroke={state.color} strokeWidth="5.5" strokeLinecap="round" style={{ filter: `drop-shadow(0 0 7px ${state.color}) drop-shadow(0 0 16px ${state.color})` }} />
            <path d={notch} fill="none" stroke="#ffffff" strokeWidth="1.4" strokeLinecap="round" opacity="0.5" />
            <text
              x="500" y="478" textAnchor="middle"
              fill={state.color}
              fontFamily="'Bradley Hand', 'Noteworthy', 'Marker Felt', 'Segoe Print', cursive"
              fontSize="86" fontWeight="700"
              transform="rotate(-2 500 460)"
            >{state.label}</text>
            <text
              x="500" y="526" textAnchor="middle"
              fill="rgba(255,255,255,0.72)"
              fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif"
              fontSize="23"
            >{state.sub}</text>
          </g>
        ))}

        {/* Pointing arrow from the handwritten meaning to the glow */}
        <path d="M 676 432 C 746 372 728 166 608 74" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" opacity="0.92" />
        <path d="M 628 92 L 608 74 L 626 106" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.92" />

        <ellipse cx="500" cy="0" rx="98" ry="5" fill="rgba(0,0,0,0.45)" />
        <path d={notch + " Z"} fill="#020307" />
        <circle cx="500" cy="10" r="3.5" fill="#232a3d" />

        <g fontFamily="-apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif" fontSize="15" fill="rgba(255,255,255,0.48)">
          <circle cx="412" cy="582" r="5" fill="#14D9F5" />
          <text x="426" y="587">Working</text>
          <circle cx="514" cy="582" r="5" fill="#FFA51F" />
          <text x="528" y="587">Needs you</text>
          <circle cx="632" cy="582" r="5" fill="#1FE07A" />
          <text x="646" y="587">Finished</text>
          <circle cx="726" cy="582" r="5" fill="#FF3B1F" />
          <text x="740" y="587">Failed</text>
        </g>
      </svg>
    </div>
  );
}
