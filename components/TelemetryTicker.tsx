"use client";

export function TelemetryTicker() {
  const items = [
    { label: "APPLE SILICON & INTEL", desc: "NATIVELY OPTIMIZED FOR MAC" },
    { label: "100% PRIVATE ON DEVICE", desc: "FILES NEVER LEAVE YOUR MAC" },
    { label: "LIFETIME OWNERSHIP", desc: "NO MONTHLY SUBSCRIPTIONS" },
    { label: "INSTANT APP LAUNCH", desc: "OPENS IN LESS THAN A SECOND" },
    { label: "NO ACCOUNT REQUIRED", desc: "DOWNLOAD AND RUN IMMEDIATELY" },
    { label: "ZERO TRACKING OR ADS", desc: "CLEAN & DISTRACTION-FREE" },
    { label: "BATTERY EFFICIENT", desc: "NO HEAVY BACKGROUND PROCESSES" },
  ];

  return (
    <div className="ticker" aria-hidden="true">
      <div className="ticker-track">
        {[...items, ...items, ...items].map((item, idx) => (
          <span key={idx}>
            <span className="dot" />
            <b>{item.label}</b>
            <span style={{ color: "rgba(255, 255, 255, 0.4)", fontWeight: 400 }}>
              [{item.desc}]
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
