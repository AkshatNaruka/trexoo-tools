"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const HASHCHECK_PRICE = craftProductPrice("hashcheck");

interface ArtifactItem {
  id: string;
  name: string;
  size: string;
  speed: string;
  hashes: Record<"SHA-256" | "SHA-512" | "BLAKE3", string>;
  tampered: Record<"SHA-256" | "SHA-512" | "BLAKE3", string>;
}

const ARTIFACTS: ArtifactItem[] = [
  {
    id: "sequoia",
    name: "macOS_Sequoia_15.3_Universal.dmg",
    size: "14.2 GB",
    speed: "4.6 GB/s · 3.1s",
    hashes: {
      "SHA-256": "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
      "SHA-512": "cf83e1357eefb8bd...f1542850d66d8007d620e4050b5715dc83f4a921d36ce9ce",
      BLAKE3: "af1349b9f5f9a1a6a0404dea36dcc9499bcb25c9adc112b7cc9a93cae41f3262",
    },
    tampered: {
      "SHA-256": "9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08",
      "SHA-512": "ee26b0dd4af7e749...8a27a47129434c04a85f52b2b0881953527e17b274117bd8",
      BLAKE3: "4878ca0425c739fa427f7eda20fe845f6b2e46ba5fe2a14df5b1e32f50603215",
    },
  },
  {
    id: "ledger",
    name: "ledger-live-desktop-2.85.0-mac.dmg",
    size: "184 MB",
    speed: "4.8 GB/s · 0.04s",
    hashes: {
      "SHA-256": "4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
      "SHA-512": "768412320f7b0aa5...31b3b92927c7a1204c32e6a505a0b5b0a62988c4b62b2220",
      BLAKE3: "d74981efa70a0c880b8d8c1985d075dbcbf679b99a5f9914e5aaf96b831a9e24",
    },
    tampered: {
      "SHA-256": "ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
      "SHA-512": "1122334455667788...99aabbccddeeff00112233445566778899aabbccddeeff00",
      BLAKE3: "0182736455463728191029384756aabbccddeeff00112233445566778899aabb",
    },
  },
  {
    id: "openssl",
    name: "openssl-3.4.0.tar.gz",
    size: "17.8 MB",
    speed: "4.9 GB/s · 0.004s",
    hashes: {
      "SHA-256": "e15dda82fe2fe8139dc2ac21a36d4ca01d5313c75f99f46c4e8a27709b7294bf",
      "SHA-512": "a1b2c3d4e5f60718...293a4b5c6d7e8f90a1b2c3d4e5f60718293a4b5c6d7e8f90",
      BLAKE3: "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
    },
    tampered: {
      "SHA-256": "33445566778899aa00112233445566778899aabbccddeeff0011223344556677",
      "SHA-512": "ffeeddccbbaa9988...7766554433221100ffeeddccbbaa99887766554433221100",
      BLAKE3: "77889900aabbccddeeff11223344556677889900aabbccddeeff112233445566",
    },
  },
];

function HashCheckStage() {
  const [artifactId, setArtifactId] = useState("sequoia");
  const [algo, setAlgo] = useState<"SHA-256" | "SHA-512" | "BLAKE3">("SHA-256");
  const [tampered, setTampered] = useState(false);

  const item = ARTIFACTS.find((a) => a.id === artifactId) ?? ARTIFACTS[0];
  const expected = item.hashes[algo];
  const computed = tampered ? item.tampered[algo] : item.hashes[algo];

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      {/* Top Artifact & Algorithm Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {ARTIFACTS.map((a) => (
            <button
              key={a.id}
              type="button"
              onClick={() => {
                setArtifactId(a.id);
                setTampered(false);
              }}
              style={{
                background: artifactId === a.id ? "#06b6d4" : "rgba(255,255,255,0.06)",
                color: artifactId === a.id ? "#03161a" : "rgba(255,255,255,0.75)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "5px 12px",
                fontSize: 12,
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {a.name.split("_")[0].split("-")[0]} ({a.size})
            </button>
          ))}
        </div>

        <div style={{ display: "flex", gap: 6 }}>
          {(["SHA-256", "SHA-512", "BLAKE3"] as const).map((al) => (
            <button
              key={al}
              type="button"
              onClick={() => setAlgo(al)}
              style={{
                background: algo === al ? "rgba(6, 182, 212, 0.22)" : "rgba(255,255,255,0.04)",
                color: algo === al ? "#a5f3fc" : "rgba(255,255,255,0.6)",
                border: algo === al
                  ? "1px solid rgba(6, 182, 212, 0.45)"
                  : "1px solid rgba(255,255,255,0.08)",
                borderRadius: 99,
                padding: "4px 11px",
                fontSize: 11.5,
                fontWeight: 650,
                cursor: "pointer",
              }}
            >
              {al}
            </button>
          ))}
        </div>
      </div>

      {/* Verification Vault Card */}
      <div
        style={{
          borderRadius: 14,
          background: tampered ? "rgba(244, 63, 94, 0.08)" : "rgba(16, 185, 129, 0.07)",
          border: tampered
            ? "1px solid rgba(244, 63, 94, 0.38)"
            : "1px solid rgba(16, 185, 129, 0.34)",
          padding: 16,
          transition: "all 0.25s ease",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 12,
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, color: "#fff" }}>{item.name}</div>
            <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.52)" }}>
              Apple CryptoKit Hardware Stream &middot; {item.speed}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                fontSize: 12,
                fontWeight: 700,
                padding: "5px 12px",
                borderRadius: 99,
                background: tampered ? "rgba(244, 63, 94, 0.22)" : "rgba(16, 185, 129, 0.22)",
                color: tampered ? "#fda4af" : "#6ee7b7",
              }}
            >
              {tampered ? "✕ MISMATCH — BYTE TAMPERED" : "✓ CRYPTOGRAPHIC MATCH"}
            </span>
            <button
              type="button"
              onClick={() => setTampered(!tampered)}
              style={{
                background: "rgba(255,255,255,0.08)",
                color: "#fff",
                border: "1px solid rgba(255,255,255,0.16)",
                borderRadius: 99,
                padding: "5px 12px",
                fontSize: 11.5,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {tampered ? "Restore Authentic File" : "Simulate 1-Byte Tamper"}
            </button>
          </div>
        </div>

        {/* Digest Comparison Rows */}
        <div style={{ display: "grid", gap: 8, fontFamily: "var(--mono)", fontSize: 12 }}>
          <div
            style={{
              padding: "9px 12px",
              borderRadius: 9,
              background: "rgba(0,0,0,0.35)",
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              overflowX: "auto",
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.45)", flexShrink: 0 }}>COMPUTED:</span>
            <span style={{ color: tampered ? "#fda4af" : "#6ee7b7" }}>{computed}</span>
          </div>
          <div
            style={{
              padding: "9px 12px",
              borderRadius: 9,
              background: "rgba(0,0,0,0.35)",
              display: "flex",
              justifyContent: "space-between",
              gap: 12,
              overflowX: "auto",
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.45)", flexShrink: 0 }}>EXPECTED:</span>
            <span style={{ color: "#e2e8f0" }}>{expected}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "hashcheck",
  name: "HashCheck",
  glyph: "#",
  price: HASHCHECK_PRICE,
  downloadUrl: downloadUrlFor("hashcheck"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f3f6f7",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#e6eef0",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(6, 182, 212, 0.32)",
    "--stage-glow-2": "rgba(16, 185, 129, 0.24)",
    "--stage-bg-1": "#08191e",
    "--stage-bg-2": "#040c0f",
  } as React.CSSProperties,
  eyebrow: "Hardware-Accelerated Checksum & Integrity Vault",
  heroTitleMain: "Trust the binary.",
  heroTitleSerif: "Verify the byte.",
  heroSub:
    "Drop any installer, ISO, or firmware archive onto HashCheck. Powered by Apple CryptoKit, it computes SHA-256, SHA-512, BLAKE3, and MD5 simultaneously and matches clipboard digests automatically.",
  heroNote: `macOS 14+ · Apple Silicon CryptoKit · One-time ${HASHCHECK_PRICE} purchase, no subscription`,
  menubarLeft: ["Verify", "Algorithms", "HMAC", "Manifest"],
  menubarStatus: "CryptoKit · 4.8 GB/s",
  windowTitle: "HashCheck — Cryptographic Integrity Vault",
  windowBadge: "ARMv8 Crypto Extensions",
  heroStage: <HashCheckStage />,
  statementMain: "One corrupted bit can compromise an entire release.",
  statementSerif: "Know for sure in three seconds.",
  statementDim: "Without comparing 64 hex characters by eye.",
  ticker: [
    `One-time purchase (${HASHCHECK_PRICE})`,
    "SHA-256 · SHA-512 · BLAKE3 · MD5",
    "Auto-clipboard match",
    "4.8 GB/s Apple Silicon speed",
    "HMAC key signing",
    "SHA256SUMS manifest export",
    "100% air-gapped offline",
  ],
  sceneEyebrow: "Zero-effort verification",
  sceneTitleMain: "Copy the checksum.",
  sceneTitleSerif: "Drop the file. Done.",
  sceneSub:
    "HashCheck reads the expected digest straight from your macOS clipboard the moment you drop a file, highlighting exact character matches or tampering immediately.",
  scenes: [
    {
      tag: "Auto-Clipboard",
      eyebrow: "Zero Paste Required",
      title: "Copy a SHA-256 from GitHub Releases and drop your .dmg.",
      detail:
        "HashCheck detects hex digests on your clipboard automatically and lights up green the instant the file’s computed hash matches.",
      badge: "Instant Seal",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(16, 185, 129, 0.14)",
            border: "1px solid rgba(16, 185, 129, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#a7f3d0",
          }}
        >
          ✓ Clipboard SHA-256 matched e3b0c442...7852b855 (64/64 chars)
        </div>
      ),
    },
    {
      tag: "Multi-Engine",
      eyebrow: "Single-Pass Streaming",
      title: "Compute SHA-256, SHA-512, BLAKE3, and MD5 in one disk read.",
      detail:
        "Instead of reading a 15 GB ISO four separate times, HashCheck feeds chunks to all digest engines in parallel.",
      badge: "4.8 GB/s Throughput",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(6, 182, 212, 0.14)",
            border: "1px solid rgba(6, 182, 212, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#a5f3fc",
          }}
        >
          14.2 GB image hashed in 3.1s across 4 algorithms simultaneously
        </div>
      ),
    },
    {
      tag: "Manifests",
      eyebrow: "Release Engineering",
      title: "Generate or verify SHA256SUMS for an entire folder.",
      detail:
        "Shipping a macOS binary or open-source release? Drop your build folder to export a standard checksum manifest in one click.",
      badge: "SHA256SUMS Compatible",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(255, 255, 255, 0.06)",
            border: "1px solid rgba(255, 255, 255, 0.15)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
          }}
        >
          e15dda82...94bf  HashCheck-macOS-Universal.dmg
        </div>
      ),
    },
    {
      tag: "HMAC",
      eyebrow: "Webhook & API Signing",
      title: "Verify HMAC-SHA256 signatures with a secret key.",
      detail:
        "Test Stripe, GitHub, or Slack webhook signatures locally by entering your signing secret and payload.",
      badge: "HMAC-SHA256 / 512",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(168, 85, 247, 0.14)",
            border: "1px solid rgba(168, 85, 247, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#e9d5ff",
          }}
        >
          HMAC-SHA256(secret, payload) &rarr; Signature Verified
        </div>
      ),
    },
  ],
  ambientPill: "Finder Quick Action",
  ambientTitle: "Right-click any file in Finder to verify its hash in place.",
  ambientSub: "Drop. Match. Verified.",
  ambientPrivacy: "Air-gapped execution · Zero network entitlements",
  aboutIntroMain: "Squinting at terminal output to compare two 64-character strings:",
  aboutIntroSerif: "is how mistakes happen.",
  aboutIntroTail:
    "HashCheck pairs Apple Silicon’s hardware crypto instructions with an unmistakable visual verification seal.",
  bentoDarkTitle: "ARMv8 hardware crypto:",
  bentoDarkMuted:
    "utilizes dedicated SHA instructions on M1/M2/M3/M4 chips to saturate your NVMe SSD’s read bandwidth.",
  bentoToggleLabel: "Auto-Compare",
  bentoTogglePillOff: "Manual Compare",
  bentoTogglePillOn: "Clipboard Match Active",
  bentoGlassLabel: "Instant cryptographic seal",
  bentoStatBig: "4.8GB/s",
  bentoStatTitle: "Sustained hash speed",
  bentoStatDesc:
    "Hashes multi-gigabyte OS images and backups in seconds without spiking memory.",
  bentoRows: [
    { label: "SHA-256 / 512", dots: 5, val: "Hardware" },
    { label: "BLAKE3", dots: 5, val: "SIMD" },
    { label: "CRC32 / MD5", dots: 4, val: "Legacy" },
  ],
  bentoTiles: [
    { icon: "🛡", label: "Auto-Match", hot: true },
    { icon: "⚡", label: "BLAKE3" },
    { icon: "🔑", label: "HMAC Sign" },
    { icon: "📄", label: "SHA256SUMS" },
  ],
  bentoNumBig: "64KB",
  bentoNumTitle: "Constant RAM footprint",
  bentoNumDesc:
    "Streams 50 GB archives in fixed-size buffers so memory usage stays flat.",
  specs: [
    { v: "4.8", u: "GB/s", l: "Hardware-accelerated streaming throughput on Apple Silicon Macs." },
    { v: "6", u: "digests", l: "SHA-256, SHA-512, SHA-384, BLAKE3, SHA-1, MD5, and CRC32 in one pass." },
    { v: "64", u: "KB RAM", l: "Constant memory footprint whether hashing a 4 KB key or a 50 GB backup." },
    { v: "0", u: "network", l: "Completely offline sandbox — your files and keys never leave your disk." },
    { v: "14+", u: "macOS", l: "Native Swift & CryptoKit app built for macOS Sonoma and Sequoia." },
    { v: HASHCHECK_PRICE, u: "once", l: "Standalone lifetime purchase. No subscriptions, no bundles." },
  ],
  accordion: [
    {
      label: "Verify",
      eyebrow: "Visual Diff Seal",
      titleMain: "Never eyeball",
      titleSerif: "a hex string again.",
      desc: "HashCheck compares computed digests against your clipboard or a .sha256 file character-by-character.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          ✓ e3b0c442...7852b855 == Clipboard (Exact Match)
        </div>
      ),
    },
    {
      label: "Batch",
      eyebrow: "Manifest Generator",
      titleMain: "Drop a folder.",
      titleSerif: "Export SHA256SUMS.",
      desc: "Verify an existing checksum manifest or generate a fresh one for your release artifacts in one click.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#a5f3fc" }}>
          12 files verified &middot; 12 passed &middot; 0 mismatches
        </div>
      ),
    },
    {
      label: "HMAC",
      eyebrow: "Keyed Signatures",
      titleMain: "Sign payloads",
      titleSerif: "with your secret.",
      desc: "Compute HMAC-SHA256 and HMAC-SHA512 digests for files or raw text strings to debug webhook signatures.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#c4b5fd" }}>
          HMAC-SHA256 &rarr; 8f434346648f6b96df89dda901c5176b...
        </div>
      ),
    },
  ],
  stepsHeadMain: "Drop. Match.",
  stepsHeadSerif: "Move forward.",
  steps: [
    {
      num: "01.",
      title: "Copy the publisher’s checksum.",
      desc: "Highlight the SHA-256 string on the download page and press ⌘C — or grab a SHA256SUMS file.",
    },
    {
      num: "02.",
      title: "Drag your downloaded file onto HashCheck.",
      desc: "HashCheck streams the file through Apple CryptoKit at gigabytes per second.",
    },
    {
      num: "03.",
      title: "See the green cryptographic seal.",
      desc: "If every bit matches your clipboard digest, HashCheck confirms authenticity immediately.",
    },
    {
      num: "04.",
      title: "Export manifests when shipping.",
      desc: "Distributing your own builds? Copy formatted SHA256SUMS lines with a single click.",
    },
  ],
  faqs: [
    {
      q: "Is HashCheck a one-time standalone purchase?",
      a: `Yes. HashCheck is ${HASHCHECK_PRICE} once for a lifetime license — sold individually with no bundle packs and no subscriptions.`,
    },
    {
      q: "Can it hash huge 50 GB virtual machine images?",
      a: "Yes. HashCheck uses fixed-buffer streaming I/O so a 50 GB file uses the exact same tiny amount of RAM as a 1 MB file.",
    },
    {
      q: "Does it support BLAKE3 as well as SHA-256?",
      a: "Yes. SHA-256, SHA-384, SHA-512, BLAKE3, SHA-1, MD5, and CRC32 are all built in.",
    },
    {
      q: "Does HashCheck ever connect to the internet?",
      a: "Never. It runs in a strict local macOS sandbox with zero network permissions.",
    },
  ],
  priceDesc:
    `Instant, hardware-accelerated file verification for macOS. Pay ${HASHCHECK_PRICE} once and own it for life.`,
  priceFeats: [
    "Apple CryptoKit hardware-accelerated SHA-256 & SHA-512",
    "High-speed SIMD BLAKE3, MD5 & CRC32 engines",
    "Automatic clipboard digest detection & visual diff",
    "Batch folder hashing & SHA256SUMS manifest export",
    "HMAC-SHA256 / SHA512 keyed signature generator",
    "Constant-memory streaming for 50 GB+ files",
    `One-time ${HASHCHECK_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "Verify before you run.",
  finalTitleSerif: "In a single drop.",
  footerEyebrow: "Cryptographic file verification",
  footerStatementMain: "Every installer, image, and release archive",
  footerStatementDim: "— SHA-256, SHA-512, BLAKE3 —",
  footerStatementTail: "verified at hardware speed on your Mac.",
  siblingLinks: craftSiblingLinks(["jsonlens", "textdiff", "notchly", "subnetmate"]),
};

export default function HashCheckSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
