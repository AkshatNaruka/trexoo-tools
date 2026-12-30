"use client";

import { FormEvent, useState } from "react";
import { SUPPORT_EMAIL } from "@/lib/site";

export function LostKey() {
  const [state, setState] = useState<"idle" | "busy" | "sent">("idle");
  const [error, setError] = useState("");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get("email");
    setState("busy");
    setError("");
    try {
      const response = await fetch("/api/license/resend", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
      if (response.ok) return setState("sent");
      setError(response.status === 400 ? "Please check the email address." : `We cannot look up keys right now. Write to ${SUPPORT_EMAIL} and we will send it.`);
    } catch {
      setError("There is no connection. Try again in a moment.");
    }
    setState("idle");
  }

  if (state === "sent") return <p className="st-good" role="status" style={{ maxWidth: 560 }}>If you bought something with this address, your keys and fresh download links are on their way. Look in your spam folder too.</p>;
  return (
    <form onSubmit={send} style={{ maxWidth: 560, display: "grid", gap: 14 }}>
      <div className="st-field">
        <label htmlFor="lost-email">The email address you bought with</label>
        <input id="lost-email" name="email" type="email" autoComplete="email" inputMode="email" spellCheck={false} required maxLength={254} />
      </div>
      {error && <p className="st-error" role="alert">{error}</p>}
      <div><button className="st-btn" disabled={state === "busy"}>{state === "busy" ? "Sending…" : "Send my keys and links"}</button></div>
    </form>
  );
}
