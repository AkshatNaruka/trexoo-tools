"use client";

import React, { useState } from "react";
import { CraftPageShell, CraftPageConfig } from "./CraftPageShell";
import { craftProductPrice, craftSiblingLinks } from "@/lib/craft-catalog";
import { downloadUrlFor } from "@/lib/downloads";

const SUBNETMATE_PRICE = craftProductPrice("subnetmate");

interface CidrPreset {
  prefix: number;
  mask: string;
  wildcard: string;
  hosts: string;
  range: string;
  bcast: string;
  note: string;
}

const CIDRS: Record<number, CidrPreset> = {
  16: {
    prefix: 16,
    mask: "255.255.0.0",
    wildcard: "0.0.255.255",
    hosts: "65,534",
    range: "10.24.0.1 – 10.24.255.254",
    bcast: "10.24.255.255",
    note: "Root AWS / GCP Regional VPC Block",
  },
  20: {
    prefix: 20,
    mask: "255.255.240.0",
    wildcard: "0.0.15.255",
    hosts: "4,094",
    range: "10.24.0.1 – 10.24.15.254",
    bcast: "10.24.15.255",
    note: "Kubernetes Worker Node Pool",
  },
  24: {
    prefix: 24,
    mask: "255.255.255.0",
    wildcard: "0.0.0.255",
    hosts: "254",
    range: "10.24.1.1 – 10.24.1.254",
    bcast: "10.24.1.255",
    note: "Standard Availability Zone Subnet",
  },
  26: {
    prefix: 26,
    mask: "255.255.255.192",
    wildcard: "0.0.0.63",
    hosts: "62",
    range: "10.24.1.1 – 10.24.1.62",
    bcast: "10.24.1.63",
    note: "Isolated RDS / Database Tier",
  },
  28: {
    prefix: 28,
    mask: "255.255.255.240",
    wildcard: "0.0.0.15",
    hosts: "14",
    range: "10.24.1.1 – 10.24.1.14",
    bcast: "10.24.1.15",
    note: "NAT Gateway / Load Balancer Tier",
  },
  30: {
    prefix: 30,
    mask: "255.255.255.252",
    wildcard: "0.0.0.3",
    hosts: "2",
    range: "10.24.1.1 – 10.24.1.2",
    bcast: "10.24.1.3",
    note: "Point-to-Point WireGuard / BGP Link",
  },
};

function SubnetMateStage() {
  const [prefix, setPrefix] = useState<number>(24);
  const info = CIDRS[prefix] ?? CIDRS[24];

  return (
    <div style={{ padding: "18px 22px 22px" }}>
      {/* Top Address & Prefix Selector */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 14,
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <span
            style={{
              fontFamily: "var(--mono)",
              fontSize: "clamp(22px, 2.8vw, 30px)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            10.24.1.0<span style={{ color: "#38bdf8" }}>/{prefix}</span>
          </span>
          <span
            style={{
              marginLeft: 12,
              fontSize: 12,
              color: "rgba(255,255,255,0.56)",
            }}
          >
            {info.note}
          </span>
        </div>

        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
          {[16, 20, 24, 26, 28, 30].map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => setPrefix(p)}
              style={{
                background: prefix === p ? "#0ea5e9" : "rgba(255,255,255,0.06)",
                color: prefix === p ? "#031521" : "rgba(255,255,255,0.75)",
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 99,
                padding: "5px 12px",
                fontSize: 12,
                fontWeight: 700,
                fontFamily: "var(--mono)",
                cursor: "pointer",
              }}
            >
              /{p}
            </button>
          ))}
        </div>
      </div>

      {/* Visual 32-Bit Binary Octet Bar */}
      <div
        style={{
          padding: "12px 14px",
          borderRadius: 12,
          background: "rgba(0,0,0,0.36)",
          border: "1px solid rgba(255,255,255,0.08)",
          marginBottom: 14,
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 11,
            color: "rgba(255,255,255,0.52)",
            marginBottom: 8,
            fontFamily: "var(--mono)",
          }}
        >
          <span style={{ color: "#38bdf8" }}>■ {prefix} NETWORK BITS (1)</span>
          <span style={{ color: "#34d399" }}>■ {32 - prefix} HOST BITS (0)</span>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(32, 1fr)",
            gap: 3,
          }}
        >
          {Array.from({ length: 32 }).map((_, i) => {
            const isNet = i < prefix;
            return (
              <div
                key={i}
                style={{
                  height: 16,
                  borderRadius: 3,
                  background: isNet ? "#0ea5e9" : "#10b981",
                  opacity: isNet ? 0.92 : 0.72,
                  marginRight: (i + 1) % 8 === 0 && i !== 31 ? 4 : 0,
                  transition: "all 0.2s ease",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Calculated Subnet Telemetry Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(175px, 1fr))",
          gap: 8,
          fontFamily: "var(--mono)",
        }}
      >
        {[
          { k: "USABLE HOSTS", v: info.hosts, c: "#34d399" },
          { k: "SUBNET MASK", v: info.mask, c: "#38bdf8" },
          { k: "USABLE RANGE", v: info.range, c: "#fff" },
          { k: "BROADCAST IP", v: info.bcast, c: "#cbd5e1" },
        ].map((cell) => (
          <div
            key={cell.k}
            style={{
              padding: "10px 12px",
              borderRadius: 10,
              background: "rgba(255,255,255,0.035)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            <div style={{ fontSize: 10.5, color: "rgba(255,255,255,0.45)", marginBottom: 4 }}>
              {cell.k}
            </div>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: cell.c }}>{cell.v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

const CONFIG: CraftPageConfig = {
  slug: "subnetmate",
  name: "SubnetMate",
  glyph: "⊞",
  price: SUBNETMATE_PRICE,
  downloadUrl: downloadUrlFor("subnetmate"),
  defaultTheme: "light",
  themeVars: {
    "--bg": "#f3f6f9",
    "--hero-bg": "#ffffff",
    "--surface": "#ffffff",
    "--surface-2": "#e6edf4",
    "--brand": "#2997FF",
    "--brand-soft": "rgba(41, 151, 255, 0.14)",
    "--stage-glow-1": "rgba(14, 165, 233, 0.34)",
    "--stage-glow-2": "rgba(16, 185, 129, 0.22)",
    "--stage-bg-1": "#081726",
    "--stage-bg-2": "#040b13",
  } as React.CSSProperties,
  eyebrow: "Visual IPv4 / IPv6 CIDR & VPC Architect",
  heroTitleMain: "See the bitmask,",
  heroTitleSerif: "not just the math.",
  heroSub:
    "Design AWS, GCP, and Kubernetes subnets without second-guessing octet boundaries. SubnetMate visualizes all 32 network and host bits live and splits VPC blocks cleanly.",
  heroNote: `macOS 14+ · Native Swift Network Planner · One-time ${SUBNETMATE_PRICE} purchase, no subscription`,
  menubarLeft: ["CIDR", "VPC Split", "IPv6", "Export IaC"],
  menubarStatus: "IPv4 & IPv6 · RFC 4632",
  windowTitle: "SubnetMate — Visual Bitmask & VPC Studio",
  windowBadge: "32-Bit / 128-Bit Engine",
  heroStage: <SubnetMateStage />,
  statementMain: "Overlapping CIDR blocks break production peering.",
  statementSerif: "Design your address space visually before you apply.",
  statementDim: "Zero overlap guaranteed.",
  ticker: [
    `One-time purchase (${SUBNETMATE_PRICE})`,
    "Interactive 32-bit binary mask",
    "Visual VPC subdivision",
    "AWS / GCP reserved IP mode",
    "IPv4 & IPv6 dual-stack",
    "Terraform & JSON export",
    "100% offline native app",
  ],
  sceneEyebrow: "Built for cloud & network architects",
  sceneTitleMain: "Carve up a /16,",
  sceneTitleSerif: "without a spreadsheet.",
  sceneSub:
    "Whether you are partitioning multi-AZ cloud VPCs, configuring WireGuard tunnels, or debugging firewall ACLs, SubnetMate makes CIDR boundaries tactile.",
  scenes: [
    {
      tag: "VPC Subdivision",
      eyebrow: "Hierarchical Block Splitter",
      title: "Split a 10.0.0.0/16 into Public, Private, and DB tiers visually.",
      detail:
        "Click to bisect any CIDR block into clean child subnets (/20, /24, /26) with zero gap or overlap errors.",
      badge: "Zero-Overlap Tree",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(14, 165, 233, 0.14)",
            border: "1px solid rgba(14, 165, 233, 0.35)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#bae6fd",
          }}
        >
          10.0.0.0/16 &rarr; 4&times; /20 (K8s) + 8&times; /24 (RDS &amp; NAT)
        </div>
      ),
    },
    {
      tag: "Cloud Reserved",
      eyebrow: "AWS · GCP · Azure Aware",
      title: "Account for the 5 IPs cloud providers reserve per subnet.",
      detail:
        "Standard calculators say a /24 has 254 hosts; AWS VPC gives you 251. Toggle Cloud Mode for exact usable capacity.",
      badge: "AWS 5-IP Rule",
      preview: (
        <div
          style={{
            padding: 14,
            borderRadius: 12,
            background: "rgba(16, 185, 129, 0.12)",
            border: "1px solid rgba(16, 185, 129, 0.3)",
            fontFamily: "var(--mono)",
            fontSize: 12.5,
            color: "#a7f3d0",
          }}
        >
          /28 on AWS VPC &rarr; 11 usable hosts (5 reserved by AWS)
        </div>
      ),
    },
    {
      tag: "Binary Octets",
      eyebrow: "Bitwise Inspector",
      title: "Drag the prefix slider and watch the 32 bits flip live.",
      detail:
        "See the exact binary AND between your IP address and netmask so wildcard masks and ACL rules make immediate sense.",
      badge: "Bit-Exact",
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
          11111111.11111111.11111111.11000000 &rarr; 255.255.255.192 (/26)
        </div>
      ),
    },
    {
      tag: "IPv6",
      eyebrow: "128-Bit Compression",
      title: "Expand and compress IPv6 /48 and /64 prefixes effortlessly.",
      detail:
        "Convert between abbreviated :: notation and full 8-hextet addresses while calculating /64 subnet allocations.",
      badge: "RFC 4291 IPv6",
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
          2001:db8:85a3::/48 &rarr; 65,536 &times; /64 subnets
        </div>
      ),
    },
  ],
  ambientPill: "Overlap Detector",
  ambientTitle: "Paste two CIDR blocks to verify whether they collide.",
  ambientSub: "Disjoint. Contained. Overlapping.",
  ambientPrivacy: "100% local network planning · Zero cloud calls",
  aboutIntroMain: "Subnetting in your head at 11 PM during an incident:",
  aboutIntroSerif: "is an invitation for an outage.",
  aboutIntroTail:
    "SubnetMate turns abstract CIDR slash notation into a tangible, visual map right on your Mac.",
  bentoDarkTitle: "Live bitwise arithmetic:",
  bentoDarkMuted:
    "evaluates IPv4 32-bit and IPv6 128-bit masks natively with instant wildcard and broadcast computation.",
  bentoToggleLabel: "AWS VPC Mode",
  bentoTogglePillOff: "RFC Standard (-2 IPs)",
  bentoTogglePillOn: "AWS VPC Reserved (-5 IPs)",
  bentoGlassLabel: "Visual VPC & CIDR planner",
  bentoStatBig: "32-bit",
  bentoStatTitle: "Interactive bit matrix",
  bentoStatDesc:
    "Every network and host bit rendered clearly across all four octets.",
  bentoRows: [
    { label: "IPv4 CIDR", dots: 5, val: "/1 to /32" },
    { label: "IPv6 Prefix", dots: 5, val: "/1 to /128" },
    { label: "Cloud Rules", dots: 4, val: "AWS / GCP" },
  ],
  bentoTiles: [
    { icon: "⊞", label: "VPC Splitter", hot: true },
    { icon: "01", label: "Binary View" },
    { icon: "☁️", label: "Cloud Mode" },
    { icon: "📋", label: "IaC Export" },
  ],
  bentoNumBig: "128-bit",
  bentoNumTitle: "Full IPv6 support",
  bentoNumDesc:
    "Instant zero-compression, full expansion, and /64 prefix slicing.",
  specs: [
    { v: "32", u: "& 128-bit", l: "Native bitwise engine supporting full IPv4 and IPv6 address spaces." },
    { v: "3", u: "clouds", l: "Built-in reserved IP rules for AWS (5 IPs), GCP (4 IPs), and standard RFC (2 IPs)." },
    { v: "0", u: "overlaps", l: "Visual binary tree splitter guarantees non-overlapping child subnets." },
    { v: "100", u: "% offline", l: "Your internal VPC topologies and private IP maps never leave your Mac." },
    { v: "14+", u: "macOS", l: "Native Swift application for Apple Silicon and Intel Macs." },
    { v: SUBNETMATE_PRICE, u: "once", l: "One-time standalone purchase. No subscriptions, no bundles." },
  ],
  accordion: [
    {
      label: "Bitmask",
      eyebrow: "Interactive Octets",
      titleMain: "Slide the prefix.",
      titleSerif: "Watch the bits move.",
      desc: "Understand /22 vs /26 visually with color-coded network and host bits across all four octets.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#7dd3fc" }}>
          /26 &rarr; 26 Network Bits &middot; 6 Host Bits &middot; 62 Usable IPs
        </div>
      ),
    },
    {
      label: "Splitter",
      eyebrow: "VPC Architecture",
      titleMain: "Subdivide networks",
      titleSerif: "with one click.",
      desc: "Start with a /16 or /20 and recursively split branches into /24 and /28 tiers for your Terraform plan.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#6ee7b7" }}>
          10.24.0.0/22 &rarr; [10.24.0.0/24, 10.24.1.0/24, 10.24.2.0/23]
        </div>
      ),
    },
    {
      label: "Export",
      eyebrow: "Infrastructure Ready",
      titleMain: "Copy cidr_blocks",
      titleSerif: "straight to code.",
      desc: "Export your designed subnet table as a Terraform list, Markdown documentation table, or JSON array.",
      preview: (
        <div style={{ fontFamily: "var(--mono)", fontSize: 13, color: "#c4b5fd" }}>
          private_subnets = [&quot;10.24.1.0/24&quot;, &quot;10.24.2.0/24&quot;]
        </div>
      ),
    },
  ],
  stepsHeadMain: "Pick a block.",
  stepsHeadSerif: "Carve it cleanly.",
  steps: [
    {
      num: "01.",
      title: "Enter your root IP and slash prefix.",
      desc: "Type 10.0.0.0/16 or paste any CIDR string from your cloud console or route table.",
    },
    {
      num: "02.",
      title: "Scrub the prefix bar or split into child tiers.",
      desc: "See usable hosts, netmask, wildcard mask, and broadcast update in real time.",
    },
    {
      num: "03.",
      title: "Toggle AWS or GCP reserved IP rules.",
      desc: "Ensure your Kubernetes pod or RDS subnet has the exact usable IP headcount you expect.",
    },
    {
      num: "04.",
      title: "Copy CIDR arrays into Terraform or docs.",
      desc: "One click copies your subnet plan as clean HCL, JSON, or Markdown.",
    },
  ],
  faqs: [
    {
      q: "Is SubnetMate a one-time standalone purchase?",
      a: `Yes. SubnetMate costs ${SUBNETMATE_PRICE} once for a lifetime standalone license — no subscriptions and no bundle packs.`,
    },
    {
      q: "Does it support both IPv4 and IPv6?",
      a: "Yes. SubnetMate includes both a 32-bit IPv4 CIDR architect and a 128-bit IPv6 prefix calculator.",
    },
    {
      q: "Can it check if two CIDR ranges overlap?",
      a: "Yes. Paste any list of CIDR ranges and SubnetMate immediately highlights collisions or containment.",
    },
    {
      q: "Does it require an internet connection?",
      a: "No. All bitwise math and VPC subdivision run 100% locally in native Swift.",
    },
  ],
  priceDesc:
    `A permanent visual CIDR calculator and VPC subnet planner for macOS. Pay ${SUBNETMATE_PRICE} once.`,
  priceFeats: [
    "Interactive 32-bit binary octet & netmask visualizer",
    "Recursive VPC subnet splitter with zero-overlap guarantee",
    "AWS, GCP & Azure reserved-IP capacity modes",
    "CIDR collision & containment verifier",
    "Full IPv6 128-bit prefix & compression support",
    "One-click Terraform, JSON & Markdown table export",
    `One-time ${SUBNETMATE_PRICE} standalone purchase — no subscription`,
  ],
  finalTitleMain: "Never miscalculate a mask.",
  finalTitleSerif: "Own SubnetMate.",
  footerEyebrow: "Visual CIDR & VPC studio",
  footerStatementMain: "Every CIDR block, netmask, and VPC tier",
  footerStatementDim: "— IPv4, IPv6, cloud-reserved —",
  footerStatementTail: "mapped visually on your Mac.",
  siblingLinks: craftSiblingLinks(['portpilot', 'hashcheck', 'jsonlens', 'notchly']),
};

export default function SubnetMateSite() {
  return <CraftPageShell cfg={CONFIG} />;
}
