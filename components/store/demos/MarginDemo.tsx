"use client";

import { useState } from "react";
import { Rows } from "./Rows";

const money = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });

export default function MarginDemo() {
  const [cost, setCost] = useState("18");
  const [price, setPrice] = useState("49");
  const [discount, setDiscount] = useState(0);
  const [card, setCard] = useState(true);

  const sale = (off: number) => {
    const paid = Number(price) * (1 - off / 100);
    const fee = card && paid > 0 ? paid * 0.029 + 0.3 : 0;
    return { paid, fee, profit: paid - fee - Number(cost) };
  };
  const valid = cost !== "" && price !== "" && Number(cost) >= 0 && Number(price) > 0;
  const now = sale(discount), full = sale(0);
  const share = (n: number) => `${Math.max(0, (n / now.paid) * 100)}%`;

  return (
    <div className="st-demo">
      <div className="st-two" style={{ gap: 20 }}>
        <div className="st-field"><label htmlFor="m-cost">It costs me ($)</label><input id="m-cost" type="number" inputMode="decimal" min="0" step="any" value={cost} onChange={(e) => setCost(e.target.value)} /></div>
        <div className="st-field"><label htmlFor="m-price">I sell it for ($)</label><input id="m-price" type="number" inputMode="decimal" min="0" step="any" value={price} onChange={(e) => setPrice(e.target.value)} /></div>
      </div>
      <div className="st-field">
        <label htmlFor="m-off">Discount: {discount}%</label>
        <input id="m-off" type="range" min={0} max={70} step={5} value={discount} onChange={(e) => setDiscount(Number(e.target.value))} />
      </div>
      <label><input type="checkbox" checked={card} onChange={(e) => setCard(e.target.checked)} />Take off a card fee of 2.9% and $0.30</label>
      {valid ? (
        <>
          <div aria-live="polite">
            <p className="st-answer">{money(now.profit)}</p>
            <p className="st-soft">{now.profit > 0 ? "kept from every sale" : "You lose money on every sale."}{discount > 0 && now.profit > 0 && full.profit > now.profit ? `. You need to sell ${(full.profit / now.profit).toFixed(1)} times as many to earn the same.` : ""}</p>
          </div>
          {now.profit > 0 && (
            <div className="st-bar" aria-hidden="true">
              <div style={{ width: share(Number(cost)), background: "#b4b4ba" }} />
              <div style={{ width: share(now.fee), background: "#e8963a" }} />
              <div style={{ width: share(now.profit), background: "var(--tint)" }} />
            </div>
          )}
          <Rows rows={[["Customer pays", money(now.paid)], ["Fee", money(now.fee)], ["Margin", `${((now.profit / now.paid) * 100).toFixed(1)}%`], ["Markup", Number(cost) > 0 ? `${((now.profit / Number(cost)) * 100).toFixed(1)}%` : "No cost"]]} />
        </>
      ) : <p className="st-bad">Enter a cost and a price above zero.</p>}
    </div>
  );
}
