"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Code,
  ShieldCheck,
  Clock,
  Check,
  Copy,
  Play,
  Network,
  Calculator,
  QrCode,
  GitCompare,
  Calendar,
  AlertTriangle,
  Server,
  HardDrive,
  FileImage,
  FileText,
  Trash2,
  RefreshCw,
  Sliders,
  CheckCircle2
} from "lucide-react";

export type DemoTab =
  | "port"
  | "space"
  | "json"
  | "hash"
  | "time"
  | "subnet"
  | "margin"
  | "qr"
  | "diff"
  | "date"
  | "compress"
  | "pdf";

interface PortProcess {
  port: number;
  process: string;
  pid: number;
  host: string;
  memory: string;
  killed: boolean;
}

const INITIAL_PORTS: PortProcess[] = [
  { port: 3000, process: "next-server (Node.js)", pid: 4891, host: "127.0.0.1", memory: "46 MB", killed: false },
  { port: 8080, process: "api-gateway (Spring)", pid: 7210, host: "0.0.0.0", memory: "128 MB", killed: false },
  { port: 5432, process: "postgres-db (Engine)", pid: 1402, host: "127.0.0.1", memory: "78 MB", killed: false },
  { port: 6379, process: "redis-server (Cache)", pid: 9811, host: "127.0.0.1", memory: "22 MB", killed: false },
  { port: 27017, process: "mongod (NoSQL)", pid: 3105, host: "127.0.0.1", memory: "84 MB", killed: false },
];

export function LiveToolDemos({ initialTab = "port" }: { initialTab?: DemoTab }) {
  const [activeTab, setActiveTab] = useState<DemoTab>(initialTab);

  // Helper for copy
  const copyToClipboard = (text: string, setCopied: (v: boolean) => void) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // ──────────────────────────────────────────
  // 1. PortPilot State
  // ──────────────────────────────────────────
  const [ports, setPorts] = useState<PortProcess[]>(INITIAL_PORTS);
  const [portFilter, setPortFilter] = useState("");
  const [terminalLog, setTerminalLog] = useState<string>("Ready. PortPilot running 100% locally on Apple Silicon.");

  const killPortProcess = (pid: number, port: number) => {
    setPorts((prev) =>
      prev.map((p) => (p.pid === pid ? { ...p, killed: true } : p))
    );
    setTerminalLog(`$ kill -9 ${pid} -> SIGKILL confirmed. Port :${port} freed in 0.04s.`);
  };

  const resetPorts = () => {
    setPorts(INITIAL_PORTS);
    setTerminalLog("Port list scanned: 5 active listening sockets detected.");
  };

  // ──────────────────────────────────────────
  // 2. SpaceEX State
  // ──────────────────────────────────────────
  const [cleanedDerived, setCleanedDerived] = useState(false);
  const [cleanedCaches, setCleanedCaches] = useState(false);
  const [cleanedTrash, setCleanedTrash] = useState(false);

  const baseDiskTotal = 512;
  const initialUsed = 342;
  const derivedGB = 48.2;
  const cachesGB = 28.4;
  const trashGB = 9.8;

  const currentReclaimed =
    (cleanedDerived ? derivedGB : 0) +
    (cleanedCaches ? cachesGB : 0) +
    (cleanedTrash ? trashGB : 0);

  const currentUsed = initialUsed - currentReclaimed;
  const currentFree = baseDiskTotal - currentUsed;

  // ──────────────────────────────────────────
  // 3. ImageShrink State
  // ──────────────────────────────────────────
  const [quality, setQuality] = useState(72);
  const [imageFormat, setImageFormat] = useState<"webp" | "jpeg" | "png">("webp");
  const rawOriginalMB = 4.8;
  const simulatedCompressedMB = useMemo(() => {
    const factor = imageFormat === "webp" ? 0.22 : imageFormat === "jpeg" ? 0.32 : 0.65;
    return Number((rawOriginalMB * (quality / 100) * factor).toFixed(2));
  }, [quality, imageFormat]);
  const savingsPercent = Math.round((1 - simulatedCompressedMB / rawOriginalMB) * 100);

  // ──────────────────────────────────────────
  // 4. Images2PDF State
  // ──────────────────────────────────────────
  const [pdfPages, setPdfPages] = useState<string[]>([
    "receipt_nov_scan.png (820 KB)",
    "nda_signed_page1.jpg (1.4 MB)",
    "id_verification_front.png (640 KB)"
  ]);
  const [pdfCompiled, setPdfCompiled] = useState(false);

  const removePdfPage = (index: number) => {
    setPdfPages((prev) => prev.filter((_, i) => i !== index));
    setPdfCompiled(false);
  };

  const movePdfPage = (index: number, dir: -1 | 1) => {
    setPdfPages((prev) => {
      const copy = [...prev];
      const target = index + dir;
      if (target < 0 || target >= copy.length) return prev;
      const temp = copy[index];
      copy[index] = copy[target];
      copy[target] = temp;
      return copy;
    });
    setPdfCompiled(false);
  };

  // ──────────────────────────────────────────
  // 5. JSONLens State
  // ──────────────────────────────────────────
  const [rawJson, setRawJson] = useState<string>(
    '{\n  "app": "JSONLens",\n  "version": "1.0.0",\n  "native": true,\n  "offline": true,\n  "memory_mb": 12,\n  "features": ["formatting", "tree-inspection", "syntax-highlighting"]\n}'
  );
  const [formattedJson, setFormattedJson] = useState<string>("");
  const [jsonError, setJsonError] = useState<string | null>(null);
  const [jsonStats, setJsonStats] = useState<{ keys: number; bytes: number } | null>(null);
  const [copiedJson, setCopiedJson] = useState(false);

  useEffect(() => {
    try {
      if (!rawJson.trim()) {
        setFormattedJson("");
        setJsonError(null);
        setJsonStats(null);
        return;
      }
      const parsed = JSON.parse(rawJson);
      setJsonError(null);
      setFormattedJson(JSON.stringify(parsed, null, 2));
      const keys = typeof parsed === "object" && parsed !== null ? Object.keys(parsed).length : 1;
      setJsonStats({ keys, bytes: new Blob([rawJson]).size });
    } catch (err: any) {
      setJsonError(err.message || "Invalid JSON syntax");
      setJsonStats(null);
    }
  }, [rawJson]);

  const loadJsonSample = (sampleType: "user" | "config" | "api") => {
    if (sampleType === "user") {
      setRawJson(
        JSON.stringify(
          {
            user: { id: "usr_99182", name: "Alex Mercer", role: "developer", verified: true },
            settings: { theme: "dark", telemetry: false, offlineOnly: true },
            tags: ["macos", "swift", "native-apple"]
          },
          null,
          2
        )
      );
    } else if (sampleType === "config") {
      setRawJson(
        JSON.stringify(
          {
            server: { host: "127.0.0.1", port: 8080, ssl: true },
            database: { driver: "sqlite", path: "./data.db", pool_size: 10 },
            cache: { ttl: 3600, driver: "memory" }
          },
          null,
          2
        )
      );
    } else {
      setRawJson(
        JSON.stringify(
          {
            status: "success",
            execution_time_ms: 0.28,
            items: [
              { id: 1, tool: "SpaceEX", price: 14.99, native: true },
              { id: 2, tool: "PortPilot", price: 9.99, native: true },
              { id: 3, tool: "Notchly", price: 9.99, native: true }
            ]
          },
          null,
          2
        )
      );
    }
  };

  const handleFormat = (spaces: number) => {
    try {
      const parsed = JSON.parse(rawJson);
      setFormattedJson(JSON.stringify(parsed, null, spaces));
      setJsonError(null);
    } catch (err: any) {
      setJsonError(err.message);
    }
  };

  const handleMinify = () => {
    try {
      const parsed = JSON.parse(rawJson);
      setFormattedJson(JSON.stringify(parsed));
      setJsonError(null);
    } catch (err: any) {
      setJsonError(err.message);
    }
  };

  // ──────────────────────────────────────────
  // 6. HashCheck State
  // ──────────────────────────────────────────
  const [hashInput, setHashInput] = useState("Apple Silicon Native macOS Utility Suite 2026");
  const [sha256Hash, setSha256Hash] = useState("");
  const [copiedHash, setCopiedHash] = useState(false);
  const [expectedHash, setExpectedHash] = useState("");

  useEffect(() => {
    const computeSHA256 = async (str: string) => {
      if (!str) {
        setSha256Hash("");
        return;
      }
      const buffer = new TextEncoder().encode(str);
      const hashBuffer = await crypto.subtle.digest("SHA-256", buffer);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      const hashHex = hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
      setSha256Hash(hashHex);
    };
    computeSHA256(hashInput);
  }, [hashInput]);

  const hashMatch = useMemo(() => {
    if (!expectedHash.trim() || !sha256Hash) return null;
    return expectedHash.trim().toLowerCase() === sha256Hash.toLowerCase();
  }, [expectedHash, sha256Hash]);

  // ──────────────────────────────────────────
  // 7. Timestamp State
  // ──────────────────────────────────────────
  const [nowSec, setNowSec] = useState<number>(() => Math.floor(Date.now() / 1000));
  const [epochInput, setEpochInput] = useState<string>(() => Math.floor(Date.now() / 1000).toString());
  const [copiedTime, setCopiedTime] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setNowSec(Math.floor(Date.now() / 1000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const convertedDate = useMemo(() => {
    const num = Number(epochInput);
    if (isNaN(num) || num <= 0) return null;
    const ms = epochInput.length > 11 ? num : num * 1000;
    const d = new Date(ms);
    return isNaN(d.getTime())
      ? null
      : {
          utc: d.toUTCString(),
          iso: d.toISOString(),
          local: d.toLocaleString(),
          relative:
            Math.abs(Math.floor((Date.now() - ms) / 1000)) +
            (ms < Date.now() ? " seconds ago" : " seconds in the future")
        };
  }, [epochInput]);

  // ──────────────────────────────────────────
  // 8. SubnetMate State
  // ──────────────────────────────────────────
  const [ipAddress, setIpAddress] = useState("192.168.1.1");
  const [cidr, setCidr] = useState(24);

  const subnetInfo = useMemo(() => {
    try {
      const parts = ipAddress.split(".").map(Number);
      if (parts.length !== 4 || parts.some((p) => isNaN(p) || p < 0 || p > 255)) {
        return null;
      }
      const hostBits = 32 - cidr;
      const totalHosts = Math.pow(2, hostBits);
      const usableHosts = totalHosts > 2 ? totalHosts - 2 : totalHosts;
      const maskBinary = "".padStart(cidr, "1").padEnd(32, "0");
      const maskParts = [
        parseInt(maskBinary.slice(0, 8), 2),
        parseInt(maskBinary.slice(8, 16), 2),
        parseInt(maskBinary.slice(16, 24), 2),
        parseInt(maskBinary.slice(24, 32), 2)
      ];
      const netmask = maskParts.join(".");
      const wildcard = maskParts.map((p) => 255 - p).join(".");
      const netParts = parts.map((p, i) => p & maskParts[i]);
      const networkAddress = netParts.join(".");
      const bcastParts = parts.map((p, i) => p | (255 - maskParts[i]));
      const broadcastAddress = bcastParts.join(".");
      return { netmask, wildcard, networkAddress, broadcastAddress, usableHosts };
    } catch {
      return null;
    }
  }, [ipAddress, cidr]);

  // ──────────────────────────────────────────
  // 9. MarginCalc State
  // ──────────────────────────────────────────
  const [costPrice, setCostPrice] = useState("45.00");
  const [markupPercent, setMarkupPercent] = useState("60");

  const marginCalculation = useMemo(() => {
    const c = parseFloat(costPrice) || 0;
    const m = parseFloat(markupPercent) || 0;
    if (c <= 0) return null;
    const selling = c * (1 + m / 100);
    const profit = selling - c;
    const grossMargin = (profit / selling) * 100;
    return {
      sellingPrice: selling.toFixed(2),
      netProfit: profit.toFixed(2),
      grossMargin: grossMargin.toFixed(1)
    };
  }, [costPrice, markupPercent]);

  // ──────────────────────────────────────────
  // 10. QRForge State
  // ──────────────────────────────────────────
  const [qrText, setQrText] = useState("https://mac.everytools.top");
  const [qrFg, setQrFg] = useState("#38bdf8");
  const [copiedQr, setCopiedQr] = useState(false);

  // ──────────────────────────────────────────
  // 11. TextDiff State
  // ──────────────────────────────────────────
  const [diffOriginal, setDiffOriginal] = useState(
    "func processPayment(amount: Double) {\n  validateCard()\n  chargeStripe(amount)\n}"
  );
  const [diffModified, setDiffModified] = useState(
    "func processPayment(amount: Double) {\n  validateCard()\n  // Switched to Dodo Payments (1-time)\n  chargeDodoPayments(amount, lifetime: true)\n}"
  );

  // ──────────────────────────────────────────
  // 12. DateCalc State
  // ──────────────────────────────────────────
  const [startDate, setStartDate] = useState("2026-01-01");
  const [endDate, setEndDate] = useState("2026-12-31");

  const dateDiffResult = useMemo(() => {
    try {
      const d1 = new Date(startDate);
      const d2 = new Date(endDate);
      const diffMs = Math.abs(d2.getTime() - d1.getTime());
      const days = Math.round(diffMs / (1000 * 60 * 60 * 24));
      const weeks = (days / 7).toFixed(1);
      return { days, weeks };
    } catch {
      return null;
    }
  }, [startDate, endDate]);

  return (
    <div style={{ width: "100%", maxWidth: "960px", margin: "0 auto" }}>
      <div
        className="x-card"
        style={{
          padding: "24px",
          background: "#08080a",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "16px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.6)",
        }}
      >
        {/* Navigation Tabs Header */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "12px",
            borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
            paddingBottom: "14px",
            marginBottom: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "var(--accent-emerald)",
                boxShadow: "0 0 8px var(--accent-emerald)",
              }}
            />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                fontWeight: 700,
                color: "#ffffff",
                letterSpacing: "0.03em",
              }}
            >
              NATIVE ENGINE SIMULATOR
            </span>
          </div>

          {/* Interactive Tool Switcher Tabs */}
          <div
            style={{
              display: "flex",
              gap: "4px",
              background: "rgba(255,255,255,0.03)",
              padding: "3px",
              borderRadius: "10px",
              border: "1px solid rgba(255,255,255,0.08)",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => setActiveTab("port")}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: activeTab === "port" ? "var(--accent-blue)" : "transparent",
                color: activeTab === "port" ? "#fff" : "var(--text-muted)",
              }}
            >
              <Server size={13} /> PortPilot
            </button>
            <button
              onClick={() => setActiveTab("space")}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: activeTab === "space" ? "var(--accent-purple)" : "transparent",
                color: activeTab === "space" ? "#fff" : "var(--text-muted)",
              }}
            >
              <HardDrive size={13} /> SpaceEX
            </button>
            <button
              onClick={() => setActiveTab("compress")}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: activeTab === "compress" ? "var(--accent-cyan)" : "transparent",
                color: activeTab === "compress" ? "#fff" : "var(--text-muted)",
              }}
            >
              <FileImage size={13} /> ImageShrink
            </button>
            <button
              onClick={() => setActiveTab("pdf")}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: activeTab === "pdf" ? "#f59e0b" : "transparent",
                color: activeTab === "pdf" ? "#000" : "var(--text-muted)",
              }}
            >
              <FileText size={13} /> Images2PDF
            </button>
            <button
              onClick={() => setActiveTab("json")}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: activeTab === "json" ? "var(--accent-blue)" : "transparent",
                color: activeTab === "json" ? "#fff" : "var(--text-muted)",
              }}
            >
              <Code size={13} /> JSONLens
            </button>
            <button
              onClick={() => setActiveTab("hash")}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: activeTab === "hash" ? "var(--accent-purple)" : "transparent",
                color: activeTab === "hash" ? "#fff" : "var(--text-muted)",
              }}
            >
              <ShieldCheck size={13} /> HashCheck
            </button>
            <button
              onClick={() => setActiveTab("subnet")}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: activeTab === "subnet" ? "var(--accent-cyan)" : "transparent",
                color: activeTab === "subnet" ? "#fff" : "var(--text-muted)",
              }}
            >
              <Network size={13} /> SubnetMate
            </button>
            <button
              onClick={() => setActiveTab("qr")}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "none",
                fontSize: "0.78rem",
                fontWeight: 600,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "5px",
                background: activeTab === "qr" ? "#ec4899" : "transparent",
                color: activeTab === "qr" ? "#fff" : "var(--text-muted)",
              }}
            >
              <QrCode size={13} /> QRForge
            </button>
          </div>
        </div>

        {/* ────────────────────────────────────────── */}
        {/* TAB 1: PORTPILOT */}
        {/* ────────────────────────────────────────── */}
        {activeTab === "port" && (
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "14px", flexWrap: "wrap", gap: "10px" }}>
              <input
                type="text"
                placeholder="Search port (3000), PID, or process..."
                value={portFilter}
                onChange={(e) => setPortFilter(e.target.value)}
                style={{
                  background: "#050508",
                  border: "1px solid rgba(255,255,255,0.12)",
                  borderRadius: "8px",
                  padding: "8px 12px",
                  color: "#fff",
                  fontSize: "0.82rem",
                  fontFamily: "var(--font-mono)",
                  width: "280px",
                }}
              />
              <button
                onClick={resetPorts}
                style={{
                  padding: "6px 12px",
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  color: "var(--text-secondary)",
                  fontSize: "0.78rem",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <RefreshCw size={13} /> Rescan All Ports
              </button>
            </div>

            <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", overflow: "hidden", marginBottom: "16px" }}>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "0.82rem", fontFamily: "var(--font-mono)" }}>
                <thead>
                  <tr style={{ background: "rgba(255,255,255,0.03)", textAlign: "left", color: "var(--text-muted)", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                    <th style={{ padding: "10px 14px" }}>PORT</th>
                    <th style={{ padding: "10px 14px" }}>PROCESS</th>
                    <th style={{ padding: "10px 14px" }}>PID</th>
                    <th style={{ padding: "10px 14px" }}>BIND</th>
                    <th style={{ padding: "10px 14px" }}>STATUS</th>
                    <th style={{ padding: "10px 14px", textAlign: "right" }}>ACTION</th>
                  </tr>
                </thead>
                <tbody>
                  {ports
                    .filter((p) => !portFilter || p.port.toString().includes(portFilter) || p.process.toLowerCase().includes(portFilter.toLowerCase()))
                    .map((p) => (
                      <tr key={p.port} style={{ borderBottom: "1px solid rgba(255,255,255,0.04)", opacity: p.killed ? 0.4 : 1, transition: "all 0.3s" }}>
                        <td style={{ padding: "12px 14px", fontWeight: 700, color: p.killed ? "var(--text-muted)" : "var(--accent-cyan)" }}>
                          :{p.port}
                        </td>
                        <td style={{ padding: "12px 14px", color: "#fff" }}>{p.process}</td>
                        <td style={{ padding: "12px 14px", color: "var(--text-muted)" }}>{p.pid}</td>
                        <td style={{ padding: "12px 14px", color: "var(--text-muted)" }}>{p.host}</td>
                        <td style={{ padding: "12px 14px" }}>
                          <span style={{
                            padding: "2px 8px",
                            borderRadius: "4px",
                            fontSize: "0.7rem",
                            fontWeight: 700,
                            background: p.killed ? "rgba(239,68,68,0.15)" : "rgba(34,197,94,0.15)",
                            color: p.killed ? "#f87171" : "var(--accent-emerald)",
                          }}>
                            {p.killed ? "TERMINATED" : "LISTENING"}
                          </span>
                        </td>
                        <td style={{ padding: "12px 14px", textAlign: "right" }}>
                          {!p.killed && (
                            <button
                              onClick={() => killPortProcess(p.pid, p.port)}
                              style={{
                                padding: "4px 10px",
                                background: "rgba(239,68,68,0.15)",
                                border: "1px solid rgba(239,68,68,0.3)",
                                borderRadius: "6px",
                                color: "#f87171",
                                fontSize: "0.72rem",
                                fontWeight: 700,
                                cursor: "pointer",
                                transition: "all 0.2s",
                              }}
                            >
                              Kill -9
                            </button>
                          )}
                        </td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            {/* Terminal Output */}
            <div style={{ background: "#000", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", padding: "12px 14px", fontFamily: "var(--font-mono)", fontSize: "0.76rem", color: "#86efac" }}>
              <span style={{ color: "var(--text-muted)" }}>[PortPilot Kernel Stream]</span> {terminalLog}
            </div>
          </div>
        )}

        {/* ────────────────────────────────────────── */}
        {/* TAB 2: SPACEEX */}
        {/* ────────────────────────────────────────── */}
        {activeTab === "space" && (
          <div>
            {/* Storage Bar Meter */}
            <div style={{ marginBottom: "20px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.85rem", marginBottom: "8px" }}>
                <span style={{ color: "var(--text-secondary)" }}>
                  Macintosh HD: <strong>{currentUsed.toFixed(1)} GB Used</strong> of {baseDiskTotal} GB
                </span>
                <span style={{ color: "var(--accent-emerald)", fontWeight: 700, fontFamily: "var(--font-mono)" }}>
                  {currentFree.toFixed(1)} GB Free ({Math.round((currentFree / baseDiskTotal) * 100)}%)
                </span>
              </div>
              <div style={{ height: "14px", background: "rgba(255,255,255,0.08)", borderRadius: "7px", overflow: "hidden", display: "flex" }}>
                <div style={{ width: `${(64.2 / baseDiskTotal) * 100}%`, background: "#3b82f6" }} title="Applications" />
                <div style={{ width: `${((cleanedDerived ? 0 : derivedGB) / baseDiskTotal) * 100}%`, background: "#8b5cf6", transition: "width 0.4s" }} title="DerivedData" />
                <div style={{ width: `${((cleanedCaches ? 0 : cachesGB) / baseDiskTotal) * 100}%`, background: "#f59e0b", transition: "width 0.4s" }} title="Caches" />
                <div style={{ width: `${((cleanedTrash ? 0 : trashGB) / baseDiskTotal) * 100}%`, background: "#ef4444", transition: "width 0.4s" }} title="Trash" />
                <div style={{ width: `${(85 / baseDiskTotal) * 100}%`, background: "#6b7280" }} title="System" />
              </div>
            </div>

            {/* Folder Drilldown Table */}
            <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", overflow: "hidden", marginBottom: "16px" }}>
              <div style={{ padding: "12px 14px", background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", justifyContent: "space-between" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>HEAVY STORAGE CONSUMERS</span>
                {currentReclaimed > 0 && (
                  <span style={{ fontSize: "0.8rem", color: "var(--accent-emerald)", fontFamily: "var(--font-mono)", fontWeight: 700 }}>
                    ✨ Reclaimed {currentReclaimed.toFixed(1)} GB
                  </span>
                )}
              </div>

              {/* Row 1: Xcode DerivedData */}
              <div style={{ padding: "12px 14px", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: cleanedDerived ? 0.35 : 1 }}>
                <div>
                  <div style={{ fontSize: "0.85rem", color: "#fff", fontWeight: 600 }}>~/Developer/Xcode/DerivedData</div>
                  <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>Old build artifacts and module caches</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#8b5cf6" }}>
                    {cleanedDerived ? "0.0 GB" : `${derivedGB} GB`}
                  </span>
                  <button
                    disabled={cleanedDerived}
                    onClick={() => setCleanedDerived(true)}
                    style={{
                      padding: "4px 12px",
                      background: cleanedDerived ? "transparent" : "rgba(139,92,246,0.15)",
                      border: "1px solid rgba(139,92,246,0.3)",
                      borderRadius: "6px",
                      color: "#c084fc",
                      fontSize: "0.75rem",
                      cursor: cleanedDerived ? "default" : "pointer",
                    }}
                  >
                    {cleanedDerived ? "Cleaned ✓" : "Purge 48 GB"}
                  </button>
                </div>
              </div>

              {/* Row 2: Library Caches */}
              <div style={{ padding: "12px 14px", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: cleanedCaches ? 0.35 : 1 }}>
                <div>
                  <div style={{ fontSize: "0.85rem", color: "#fff", fontWeight: 600 }}>~/Library/Caches (Chrome, Slack, Docker)</div>
                  <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>Unpurged app disk scratch files</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#f59e0b" }}>
                    {cleanedCaches ? "0.0 GB" : `${cachesGB} GB`}
                  </span>
                  <button
                    disabled={cleanedCaches}
                    onClick={() => setCleanedCaches(true)}
                    style={{
                      padding: "4px 12px",
                      background: cleanedCaches ? "transparent" : "rgba(245,158,11,0.15)",
                      border: "1px solid rgba(245,158,11,0.3)",
                      borderRadius: "6px",
                      color: "#fbbf24",
                      fontSize: "0.75rem",
                      cursor: cleanedCaches ? "default" : "pointer",
                    }}
                  >
                    {cleanedCaches ? "Cleaned ✓" : "Purge 28 GB"}
                  </button>
                </div>
              </div>

              {/* Row 3: Trash */}
              <div style={{ padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: cleanedTrash ? 0.35 : 1 }}>
                <div>
                  <div style={{ fontSize: "0.85rem", color: "#fff", fontWeight: 600 }}>~/.Trash</div>
                  <div style={{ fontSize: "0.74rem", color: "var(--text-muted)" }}>Deleted items awaiting permanent zeroing</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                  <span style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#ef4444" }}>
                    {cleanedTrash ? "0.0 GB" : `${trashGB} GB`}
                  </span>
                  <button
                    disabled={cleanedTrash}
                    onClick={() => setCleanedTrash(true)}
                    style={{
                      padding: "4px 12px",
                      background: cleanedTrash ? "transparent" : "rgba(239,68,68,0.15)",
                      border: "1px solid rgba(239,68,68,0.3)",
                      borderRadius: "6px",
                      color: "#f87171",
                      fontSize: "0.75rem",
                      cursor: cleanedTrash ? "default" : "pointer",
                    }}
                  >
                    {cleanedTrash ? "Empty ✓" : "Empty Trash"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ────────────────────────────────────────── */}
        {/* TAB 3: IMAGESHRINK */}
        {/* ────────────────────────────────────────── */}
        {activeTab === "compress" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px", marginBottom: "20px" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "8px" }}>
                  COMPRESSION QUALITY: {quality}%
                </label>
                <input
                  type="range"
                  min="20"
                  max="95"
                  value={quality}
                  onChange={(e) => setQuality(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--accent-cyan)", marginBottom: "16px" }}
                />

                <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "8px" }}>
                  TARGET FORMAT:
                </label>
                <div style={{ display: "flex", gap: "8px" }}>
                  {(["webp", "jpeg", "png"] as const).map((fmt) => (
                    <button
                      key={fmt}
                      onClick={() => setImageFormat(fmt)}
                      style={{
                        padding: "6px 14px",
                        borderRadius: "6px",
                        border: "1px solid rgba(255,255,255,0.12)",
                        background: imageFormat === fmt ? "var(--accent-cyan)" : "transparent",
                        color: imageFormat === fmt ? "#000" : "var(--text-secondary)",
                        fontWeight: 700,
                        fontSize: "0.78rem",
                        textTransform: "uppercase",
                        cursor: "pointer",
                      }}
                    >
                      {fmt}
                    </button>
                  ))}
                </div>
              </div>

              {/* Compression Telemetry */}
              <div style={{ background: "#000", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", padding: "18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Raw PNG File:</span>
                  <span style={{ fontFamily: "var(--font-mono)", color: "#fff", fontWeight: 700 }}>{rawOriginalMB} MB</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px", borderBottom: "1px solid rgba(255,255,255,0.08)", paddingBottom: "10px" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Output ({imageFormat.toUpperCase()}):</span>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent-cyan)", fontWeight: 700 }}>{simulatedCompressedMB} MB</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                  <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Bandwidth Saved:</span>
                  <span style={{ fontFamily: "var(--font-mono)", color: "var(--accent-emerald)", fontWeight: 800, fontSize: "1.2rem" }}>
                    -{savingsPercent}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ────────────────────────────────────────── */}
        {/* TAB 4: IMAGES2PDF */}
        {/* ────────────────────────────────────────── */}
        {activeTab === "pdf" && (
          <div>
            <div style={{ border: "1px solid rgba(255,255,255,0.08)", borderRadius: "10px", overflow: "hidden", marginBottom: "16px" }}>
              <div style={{ padding: "10px 14px", background: "rgba(255,255,255,0.03)", borderBottom: "1px solid rgba(255,255,255,0.08)", fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                REORDER PAGES PRIOR TO MERGE ({pdfPages.length} PAGES)
              </div>
              {pdfPages.map((page, index) => (
                <div key={page} style={{ padding: "12px 14px", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ width: "20px", height: "20px", borderRadius: "50%", background: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.72rem", color: "#fff", fontWeight: 700 }}>
                      {index + 1}
                    </span>
                    <span style={{ fontSize: "0.85rem", color: "#fff" }}>{page}</span>
                  </div>
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      onClick={() => movePdfPage(index, -1)}
                      disabled={index === 0}
                      style={{ padding: "4px 8px", background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "4px", color: index === 0 ? "rgba(255,255,255,0.2)" : "#fff", cursor: index === 0 ? "default" : "pointer" }}
                    >
                      ▲
                    </button>
                    <button
                      onClick={() => movePdfPage(index, 1)}
                      disabled={index === pdfPages.length - 1}
                      style={{ padding: "4px 8px", background: "rgba(255,255,255,0.06)", border: "none", borderRadius: "4px", color: index === pdfPages.length - 1 ? "rgba(255,255,255,0.2)" : "#fff", cursor: index === pdfPages.length - 1 ? "default" : "pointer" }}
                    >
                      ▼
                    </button>
                    <button
                      onClick={() => removePdfPage(index)}
                      style={{ padding: "4px 8px", background: "rgba(239,68,68,0.15)", border: "none", borderRadius: "4px", color: "#f87171", cursor: "pointer" }}
                    >
                      <Trash2 size={12} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
              <button
                onClick={() => setPdfCompiled(true)}
                className="x-btn-primary"
                style={{ padding: "10px 18px", fontSize: "0.82rem" }}
              >
                Compile into Clean PDF
              </button>
              {pdfCompiled && (
                <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "var(--accent-emerald)", fontSize: "0.82rem", fontFamily: "var(--font-mono)" }}>
                  <CheckCircle2 size={15} />
                  <span>Compiled Document_Bundle.pdf ({pdfPages.length} pages, 2.8 MB)</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ────────────────────────────────────────── */}
        {/* TAB 5: JSONLENS */}
        {/* ────────────────────────────────────────── */}
        {activeTab === "json" && (
          <div>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Presets:</span>
                <button
                  onClick={() => loadJsonSample("user")}
                  style={{
                    padding: "4px 10px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "6px",
                    color: "var(--text-secondary)",
                    fontSize: "0.75rem",
                    cursor: "pointer"
                  }}
                >
                  User Profile
                </button>
                <button
                  onClick={() => loadJsonSample("config")}
                  style={{
                    padding: "4px 10px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "6px",
                    color: "var(--text-secondary)",
                    fontSize: "0.75rem",
                    cursor: "pointer"
                  }}
                >
                  Server Config
                </button>
                <button
                  onClick={() => loadJsonSample("api")}
                  style={{
                    padding: "4px 10px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "6px",
                    color: "var(--text-secondary)",
                    fontSize: "0.75rem",
                    cursor: "pointer"
                  }}
                >
                  API Payload
                </button>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <button
                  onClick={() => handleFormat(2)}
                  style={{
                    padding: "4px 10px",
                    background: "rgba(56, 189, 248, 0.15)",
                    border: "1px solid rgba(56, 189, 248, 0.3)",
                    borderRadius: "6px",
                    color: "#38bdf8",
                    fontSize: "0.75rem",
                    fontWeight: 600,
                    cursor: "pointer"
                  }}
                >
                  Prettify (2 Space)
                </button>
                <button
                  onClick={handleMinify}
                  style={{
                    padding: "4px 10px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "6px",
                    color: "var(--text-secondary)",
                    fontSize: "0.75rem",
                    cursor: "pointer"
                  }}
                >
                  Minify
                </button>
                <button
                  onClick={() => copyToClipboard(formattedJson, setCopiedJson)}
                  style={{
                    padding: "4px 10px",
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "6px",
                    color: copiedJson ? "var(--accent-emerald)" : "var(--text-secondary)",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  {copiedJson ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedJson ? "Copied" : "Copy"}</span>
                </button>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px" }}>
              <div>
                <textarea
                  value={rawJson}
                  onChange={(e) => setRawJson(e.target.value)}
                  placeholder="Paste or type raw JSON here..."
                  rows={10}
                  style={{
                    width: "100%",
                    background: "#030305",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "12px",
                    color: "#e2e8f0",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    lineHeight: 1.5,
                    resize: "vertical",
                    outline: "none"
                  }}
                />
              </div>

              <div>
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: "180px",
                    background: "#000000",
                    border: jsonError ? "1px solid #ef4444" : "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "12px",
                    overflow: "auto",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.82rem",
                    lineHeight: 1.5
                  }}
                >
                  {jsonError ? (
                    <div style={{ color: "#f87171", display: "flex", gap: "6px", alignItems: "flex-start" }}>
                      <AlertTriangle size={15} style={{ flexShrink: 0, marginTop: "2px" }} />
                      <span>{jsonError}</span>
                    </div>
                  ) : (
                    <pre style={{ margin: 0, color: "#38bdf8" }}>{formattedJson}</pre>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ────────────────────────────────────────── */}
        {/* TAB 6: HASHCHECK */}
        {/* ────────────────────────────────────────── */}
        {activeTab === "hash" && (
          <div>
            <div style={{ marginBottom: "14px" }}>
              <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "6px" }}>
                TEXT OR BUFFER TO COMPUTE INTEGRITY HASH:
              </label>
              <input
                type="text"
                value={hashInput}
                onChange={(e) => setHashInput(e.target.value)}
                style={{
                  width: "100%",
                  background: "#030305",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  color: "#ffffff",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.85rem",
                  outline: "none"
                }}
              />
            </div>

            <div style={{ background: "#000000", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "14px", marginBottom: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>
                  GENERATED SHA-256 CHECKSUM (LOCAL WEB CRYPTO API):
                </span>
                <button
                  onClick={() => copyToClipboard(sha256Hash, setCopiedHash)}
                  style={{
                    background: "none",
                    border: "none",
                    color: copiedHash ? "var(--accent-emerald)" : "var(--text-muted)",
                    fontSize: "0.75rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  {copiedHash ? <Check size={12} /> : <Copy size={12} />}
                  <span>{copiedHash ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.85rem", color: "#c084fc", wordBreak: "break-all" }}>
                {sha256Hash || "Type text above to compute SHA-256..."}
              </div>
            </div>

            <div>
              <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "6px" }}>
                COMPARE AGAINST EXPECTED HASH (VERIFICATION):
              </label>
              <input
                type="text"
                placeholder="Paste expected SHA-256 hash here to test match..."
                value={expectedHash}
                onChange={(e) => setExpectedHash(e.target.value)}
                style={{
                  width: "100%",
                  background: "#030305",
                  border:
                    hashMatch === true
                      ? "1px solid var(--accent-emerald)"
                      : hashMatch === false
                      ? "1px solid #ef4444"
                      : "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "8px",
                  padding: "10px 14px",
                  color: "#ffffff",
                  fontFamily: "var(--font-mono)",
                  fontSize: "0.85rem",
                  outline: "none"
                }}
              />
              {hashMatch === true && (
                <div style={{ color: "var(--accent-emerald)", fontSize: "0.78rem", fontFamily: "var(--font-mono)", marginTop: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Check size={14} /> CHECKSUM VERIFIED MATCH! The payload is 100% authentic and un-tampered.
                </div>
              )}
            </div>
          </div>
        )}

        {/* ────────────────────────────────────────── */}
        {/* TAB 7: SUBNETMATE */}
        {/* ────────────────────────────────────────── */}
        {activeTab === "subnet" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: "14px", marginBottom: "16px" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "6px" }}>
                  IP ADDRESS:
                </label>
                <input
                  type="text"
                  value={ipAddress}
                  onChange={(e) => setIpAddress(e.target.value)}
                  style={{
                    width: "100%",
                    background: "#030305",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "10px 14px",
                    color: "#ffffff",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.85rem",
                    outline: "none"
                  }}
                />
              </div>

              <div>
                <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "6px" }}>
                  CIDR PREFIX (/{cidr}):
                </label>
                <input
                  type="range"
                  min="8"
                  max="30"
                  value={cidr}
                  onChange={(e) => setCidr(Number(e.target.value))}
                  style={{ width: "100%", accentColor: "var(--accent-cyan)", marginTop: "8px" }}
                />
              </div>
            </div>

            {subnetInfo && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "10px" }}>
                <div style={{ background: "#000", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", padding: "12px" }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>SUBNET MASK</div>
                  <div style={{ fontFamily: "var(--font-mono)", color: "var(--accent-cyan)", fontWeight: 700, marginTop: "4px" }}>
                    {subnetInfo.netmask}
                  </div>
                </div>
                <div style={{ background: "#000", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", padding: "12px" }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>NETWORK ADDRESS</div>
                  <div style={{ fontFamily: "var(--font-mono)", color: "#fff", fontWeight: 700, marginTop: "4px" }}>
                    {subnetInfo.networkAddress}
                  </div>
                </div>
                <div style={{ background: "#000", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", padding: "12px" }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>BROADCAST ADDRESS</div>
                  <div style={{ fontFamily: "var(--font-mono)", color: "#fff", fontWeight: 700, marginTop: "4px" }}>
                    {subnetInfo.broadcastAddress}
                  </div>
                </div>
                <div style={{ background: "#000", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "8px", padding: "12px" }}>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>USABLE HOSTS</div>
                  <div style={{ fontFamily: "var(--font-mono)", color: "var(--accent-emerald)", fontWeight: 800, fontSize: "1.1rem", marginTop: "4px" }}>
                    {subnetInfo.usableHosts.toLocaleString()}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ────────────────────────────────────────── */}
        {/* TAB 8: QRFORGE */}
        {/* ────────────────────────────────────────── */}
        {activeTab === "qr" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px", alignItems: "center" }}>
              <div>
                <label style={{ display: "block", fontSize: "0.78rem", color: "var(--text-muted)", fontFamily: "var(--font-mono)", marginBottom: "6px" }}>
                  PAYLOAD URL OR STRING:
                </label>
                <input
                  type="text"
                  value={qrText}
                  onChange={(e) => setQrText(e.target.value)}
                  style={{
                    width: "100%",
                    background: "#030305",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: "8px",
                    padding: "10px 14px",
                    color: "#ffffff",
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.85rem",
                    outline: "none",
                    marginBottom: "14px"
                  }}
                />
                <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <span style={{ fontSize: "0.78rem", color: "var(--text-muted)" }}>Foreground Color:</span>
                  <input
                    type="color"
                    value={qrFg}
                    onChange={(e) => setQrFg(e.target.value)}
                    style={{ background: "none", border: "none", width: "32px", height: "32px", cursor: "pointer" }}
                  />
                </div>
              </div>

              {/* Simulated SVG QR Matrix */}
              <div style={{ display: "flex", justifyContent: "center" }}>
                <div style={{ background: "#ffffff", padding: "16px", borderRadius: "12px", boxShadow: "0 8px 30px rgba(0,0,0,0.5)" }}>
                  <svg width="150" height="150" viewBox="0 0 100 100" fill="none">
                    {/* Finder Corners */}
                    <rect x="5" y="5" width="26" height="26" stroke={qrFg} strokeWidth="4" fill="none" rx="3" />
                    <rect x="11" y="11" width="14" height="14" fill={qrFg} rx="2" />
                    <rect x="69" y="5" width="26" height="26" stroke={qrFg} strokeWidth="4" fill="none" rx="3" />
                    <rect x="75" y="11" width="14" height="14" fill={qrFg} rx="2" />
                    <rect x="5" y="69" width="26" height="26" stroke={qrFg} strokeWidth="4" fill="none" rx="3" />
                    <rect x="11" y="75" width="14" height="14" fill={qrFg} rx="2" />
                    {/* Random Matrix Modules */}
                    <rect x="36" y="8" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="46" y="8" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="56" y="8" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="36" y="20" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="46" y="24" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="40" y="44" width="20" height="20" fill="#000" rx="4" />
                    <circle cx="50" cy="54" r="5" fill="#fff" />
                    <rect x="12" y="42" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="22" y="48" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="72" y="40" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="84" y="46" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="38" y="72" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="52" y="78" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="68" y="82" width="6" height="6" fill={qrFg} rx="1" />
                    <rect x="80" y="76" width="6" height="6" fill={qrFg} rx="1" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
