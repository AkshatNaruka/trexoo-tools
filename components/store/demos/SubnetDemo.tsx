"use client";

import { useState } from "react";
import { Rows } from "./Rows";

const CLOUDS = { "Plain network": { kept: 2, smallest: 32 }, AWS: { kept: 5, smallest: 28 }, Azure: { kept: 5, smallest: 29 }, "Google Cloud": { kept: 4, smallest: 29 } };
type Cloud = keyof typeof CLOUDS;

function toNumber(ip: string): number | null {
  const parts = ip.trim().split(".");
  if (parts.length !== 4 || !parts.every((p) => /^\d{1,3}$/.test(p) && Number(p) <= 255)) return null;
  return parts.reduce((sum, p) => sum * 256 + Number(p), 0);
}
const toIP = (n: number) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join(".");

export default function SubnetDemo() {
  const [ip, setIP] = useState("10.20.0.0");
  const [prefix, setPrefix] = useState(22);
  const [cloud, setCloud] = useState<Cloud>("Plain network");

  const value = toNumber(ip);
  const size = 2 ** (32 - prefix);
  const { kept, smallest } = CLOUDS[cloud];
  const usable = prefix > smallest ? null : prefix === 32 ? 1 : prefix === 31 ? 2 : size - kept;
  const start = value === null ? 0 : Math.floor(value / size) * size;
  const last = start + size - 1;
  const point = prefix >= 31;

  return (
    <div className="st-demo">
      <div className="st-two" style={{ gap: 20 }}>
        <div className="st-field">
          <label htmlFor="net-ip">Address</label>
          <input id="net-ip" className="mono" type="text" spellCheck={false} autoComplete="off" value={ip} onChange={(e) => {
            const [address, size] = e.target.value.split("/");
            setIP(address);
            if (size && /^\d+$/.test(size) && Number(size) <= 32) setPrefix(Number(size));
          }} />
        </div>
        <div className="st-field">
          <label htmlFor="net-cloud">Where it lives</label>
          <select id="net-cloud" value={cloud} onChange={(e) => setCloud(e.target.value as Cloud)}>{Object.keys(CLOUDS).map((c) => <option key={c}>{c}</option>)}</select>
        </div>
      </div>
      <div className="st-field">
        <label htmlFor="net-size">Size: /{prefix}</label>
        <input id="net-size" type="range" min={0} max={32} value={prefix} onChange={(e) => setPrefix(Number(e.target.value))} />
        <div className="st-bits" aria-hidden="true">{Array.from({ length: 32 }, (_, i) => <i key={i} className={i < prefix ? "on" : ""} />)}</div>
      </div>
      <div aria-live="polite">
        {value === null ? <p className="st-bad">This is not an IPv4 address. It needs four numbers from 0 to 255, such as 10.20.0.0.</p>
          : usable === null ? <p className="st-bad">{cloud} does not allow networks this small. Its smallest is /{smallest}.</p>
          : <><p className="st-answer">{usable.toLocaleString("en-US")}</p><p className="st-soft">{usable === 1 ? "address" : "addresses"} you can use in {toIP(start)}/{prefix}</p></>}
      </div>
      {value !== null && (
        <Rows rows={[
          ["First address", toIP(point ? start : start + 1)],
          ["Last address", toIP(point ? last : last - 1)],
          ["Broadcast", toIP(last)],
          ["Subnet mask", toIP(2 ** 32 - size)]
        ]} />
      )}
    </div>
  );
}
