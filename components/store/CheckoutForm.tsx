"use client";

import { FormEvent, useEffect, useState } from "react";

export function CheckoutForm({ slug }: { slug: string }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // Coming back with the browser's Back button restores the page as it was left, with the button still busy.
  useEffect(() => {
    const reset = (e: PageTransitionEvent) => { if (e.persisted) setBusy(false); };
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function pay(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/checkout", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ slug, email }) });
      const data = await response.json().catch(() => ({}));
      if (response.ok && data.checkout_url) return window.location.assign(data.checkout_url);
      setError(data.error ?? "The payment page did not open. You have not been charged. Try again in a moment.");
    } catch {
      setError("There is no connection. You have not been charged. Try again in a moment.");
    }
    setBusy(false);
  }

  return (
    <form onSubmit={pay} style={{ display: "grid", gap: 18 }}>
      <div className="st-field">
        <label htmlFor="email">Where should we send your key?</label>
        <input id="email" name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} required maxLength={254} aria-describedby="email-note" />
        <p className="st-small" id="email-note">Use an address you will keep, so you can get the key again.</p>
      </div>
      {error && <p className="st-error" role="alert">{error}</p>}
      <button className="st-btn" disabled={busy}>{busy ? "Opening the payment page…" : "Continue to payment"}</button>
      <p className="st-small">You pay on a secure page run by Dodo Payments, which adds tax where the law requires it. By buying you agree to our <a className="st-link" href="/terms">terms</a> and <a className="st-link" href="/privacy">privacy notes</a>.</p>
    </form>
  );
}
