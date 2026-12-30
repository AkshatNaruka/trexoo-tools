"use client";

import { useEffect, useState } from "react";
import { getProductBySlug, keysOf, NOTARISED } from "@/lib/products";
import { unblockHelpFor } from "@/lib/downloads";
import { SUPPORT_EMAIL } from "@/lib/site";
import { CopyLine, Install } from "./Install";

type Order = {
  status: "checking" | "waiting" | "late" | "paid" | "failed" | "unknown";
  slug?: string;
  licenseKey?: string;
  email?: string;
  downloadToken?: string;
};
const TRIES = 20;

export function OrderStatus({ paymentId }: { paymentId: string }) {
  const [order, setOrder] = useState<Order>({ status: paymentId ? "checking" : "unknown" });

  useEffect(() => {
    if (!paymentId) return;
    let stop = false;
    let timer: ReturnType<typeof setTimeout>;
    const check = async (left: number) => {
      const answer: Order = await fetch(`/api/checkout/verify?payment_id=${encodeURIComponent(paymentId)}`, { cache: "no-store" }).then((r) => r.json()).catch(() => ({ status: "waiting" }));
      if (stop) return;
      if (answer.status !== "waiting") return setOrder(answer);
      setOrder({ status: left > 0 ? "waiting" : "late" });
      if (left > 0) timer = setTimeout(() => check(left - 1), 3000);
    };
    check(TRIES);
    return () => { stop = true; clearTimeout(timer); };
  }, [paymentId]);

  const mail = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(`My order ${paymentId}`)}`;
  const help = <p className="st-small" style={{ marginTop: 26 }}>Something wrong? <a className="st-link" href={mail}>Write to us</a>{paymentId && <> and mention order <span className="mono">{paymentId}</span></>}.</p>;

  if (order.status === "checking" || order.status === "waiting") {
    return <div role="status"><h1>Getting your key</h1><p className="st-lead">{order.status === "checking" ? "One moment." : "Your payment is being confirmed. This page updates by itself."}</p></div>;
  }
  if (order.status === "late") {
    return <div role="status"><h1>Your payment is taking longer than usual</h1><p className="st-lead">You can close this page. We email your key as soon as the payment is confirmed. You do not need to pay again.</p>{help}</div>;
  }
  const product = order.slug ? getProductBySlug(order.slug) : undefined;
  if (order.status === "failed") {
    return <div role="status"><h1>The payment did not go through</h1><p className="st-lead">You have not bought anything. Go back to the app you wanted and try again, perhaps with another card.</p><div className="st-row"><a className="st-btn" href="/products">See the apps</a></div>{help}</div>;
  }
  if (order.status !== "paid" || !product) {
    return <div role="status"><h1>We cannot find this order</h1><p className="st-lead">If you have paid, your key is in your email. Look in your spam folder too.</p><div className="st-row"><a className="st-btn" href="/support#lost-key">Send my key again</a></div>{help}</div>;
  }

  const { name, slug, copy, includes } = product;
  const keys = order.licenseKey ? keysOf(product, order.licenseKey) : [];
  const isPaidOnly = product.accessModel === "paid-only";
  const origin = typeof window !== "undefined" ? window.location.origin : "https://mac.everytools.top";
  const encodedToken = order.downloadToken ? encodeURIComponent(order.downloadToken) : "";
  const paidInstallCmd = encodedToken ? `curl -fsSL "${origin}/api/install?token=${encodedToken}" | bash` : "";
  const paidApps = includes ? includes.flatMap((s) => { const a = getProductBySlug(s); return a ? [a] : []; }) : [product];

  return (
    <div style={{ maxWidth: 720, "--tint": copy?.accent ?? "#1d1d1f" } as React.CSSProperties}>
      <p className="st-name">{!includes && <img src={`/images/app-icons/${slug}.webp`} alt="" width={52} height={52} />}{name}</p>
      <h1>Thank you. {product.includes ? `The ${name}` : name} is yours.</h1>
      {keys.length > 0 ? (
        <>
          <p className="st-lead">{includes ? "Here are your keys, one for each app. We also sent them" : "Here is your key. We also sent it"}{order.email ? ` to ${order.email}` : " by email"}.</p>
          <ul className="st-keys">
            {keys.map(({ app, key }) => (
              <li key={app.slug}>
                {includes && <strong><img src={`/images/app-icons/${app.slug}.webp`} alt="" width={28} height={28} />{app.name}</strong>}
                <CopyLine text={key} label="Copy key" />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <p className="st-lead">{`Your key is on its way${order.email ? ` to ${order.email}` : " by email"}.`}</p>
      )}
      <h2 style={{ margin: "44px 0 16px" }}>What to do now</h2>
      <ol className="st-steps">
        <li>If you do not have {includes ? "the apps" : name} yet, install {includes ? "them" : "it"} as shown below.</li>
        <li>{slug === "notchly" ? "Open Notchly, open Settings, click Enter Key under Account, and paste the key." : copy ? `Open the ${includes ? "app’s" : name} menu, choose License and paste the key.` : `Paste the key when ${name} asks for it.`}</li>
      </ol>
      <h2 style={{ margin: "44px 0 16px" }}>Install {includes ? "all six" : name}</h2>
      {isPaidOnly && encodedToken ? (
        <div className="st-install">
          <div>
            <h3>The easy way</h3>
            <p className="st-soft">Open Terminal (press ⌘ and the space bar, type Terminal, press Return). Paste your personal install line and press Return.</p>
            <CopyLine text={paidInstallCmd} />
            <p className="st-small">Your personal download links stay active for 7 days. Need them again later? Visit <a className="st-link" href="/support#lost-key">/support#lost-key</a>.</p>
          </div>
          <div>
            <h3>Or download directly</h3>
            <ul className="st-ticks" style={{ marginTop: 8 }}>
              {paidApps.map((app) => {
                const qs = includes ? `token=${encodedToken}&app=${encodeURIComponent(app.slug)}` : `token=${encodedToken}`;
                return (
                  <li key={app.slug}>
                    <a className="st-link" href={`/api/download?${qs}`}>Download {app.name} ZIP</a>
                  </li>
                );
              })}
            </ul>
            {!NOTARISED && !includes && (
              <p className="st-soft" style={{ marginTop: 10 }}>macOS will say it cannot check the app because we are not in Apple’s paid program yet. {unblockHelpFor(slug)}</p>
            )}
          </div>
        </div>
      ) : (
        <Install product={product} />
      )}
      {help}
    </div>
  );
}
