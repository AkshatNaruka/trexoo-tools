"use client";

import { useMemo, useState } from "react";
import { DEVSET_APPS, evaluateDevSet, formatCents } from "@/lib/devset-pricing";

export function DevSetCalculator() {
  const [selected, setSelected] = useState<string[]>(["jsonlens", "textdiff", "timestamp"]);
  const [owned, setOwned] = useState<string[]>([]);

  const result = useMemo(() => evaluateDevSet(selected, owned), [selected, owned]);

  const toggle = (list: string[], setter: (next: string[]) => void, slug: string) => {
    setter(list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug]);
  };

  return (
    <section className="st-in" id="calculator">
      <h2>Check whether singles or the set cost less</h2>
      <p className="st-soft" style={{ maxWidth: 680, marginBottom: 16 }}>
        Select the jobs you actually need and mark anything you already own. Checks stay in your browser. Each app installs and activates independently.
      </p>
      <div className="st-calc">
        <div className="st-calc-presets">
          <button
            type="button"
            className="st-btn plain"
            onClick={() => {
              setSelected(DEVSET_APPS.map((a) => a.slug));
              setOwned([]);
            }}
          >
            All 6 apps ($14.99 vs $35.94)
          </button>
          <button
            type="button"
            className="st-btn plain"
            onClick={() => {
              setSelected(["jsonlens", "textdiff", "timestamp"]);
              setOwned([]);
            }}
          >
            Incident trio ($14.97 individually)
          </button>
          <button
            type="button"
            className="st-btn plain"
            onClick={() => {
              setSelected([]);
              setOwned([]);
            }}
          >
            Clear
          </button>
        </div>

        <ul className="st-calc-list">
          {DEVSET_APPS.map((app) => {
            const isSelected = selected.includes(app.slug);
            const isOwned = owned.includes(app.slug);
            return (
              <li key={app.slug} className="st-calc-row">
                <label className="st-calc-pick">
                  <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => toggle(selected, setSelected, app.slug)}
                  />
                  <span>
                    <strong>{app.name}</strong>
                    <small>{app.job}</small>
                  </span>
                </label>
                <span className="st-calc-price">{formatCents(app.priceCents)}</span>
                <label className="st-calc-own">
                  <input
                    type="checkbox"
                    checked={isOwned}
                    onChange={() => toggle(owned, setOwned, app.slug)}
                  />
                  <span>Already own</span>
                </label>
              </li>
            );
          })}
        </ul>

        <div className="st-calc-verdict" role="status" aria-live="polite">
          {result.recommendation === "none" && (
            <div>
              <h3>Select at least one app you do not already own</h3>
              <p className="st-soft">Only pay for the tools your workflow actually repeats.</p>
            </div>
          )}

          {result.recommendation === "singles" && (
            <div>
              <h3>
                Buy individually: {formatCents(result.singlesCents)}{" "}
                <small className="st-soft">
                  ({result.savingsWithSinglesCents > 0
                    ? `saves ${formatCents(result.savingsWithSinglesCents)} vs ${formatCents(result.setPriceCents)} set`
                    : `matches ${formatCents(result.setPriceCents)} set`})
                </small>
              </h3>
              <p className="st-soft">
                For {result.needed.length} {result.needed.length === 1 ? "app" : "apps"}, buying individually is cheaper than or equal to the Developer set.
              </p>
              <div className="st-row">
                {result.needed.map((app) => (
                  <a key={app.slug} className="st-btn plain" href={`/checkout?product=${app.slug}`}>
                    Buy {app.name} ({formatCents(app.priceCents)})
                  </a>
                ))}
              </div>
            </div>
          )}

          {result.recommendation === "set" && (
            <div>
              <h3>
                Buy the Developer set: {formatCents(result.setPriceCents)}{" "}
                <small className="st-soft">
                  (saves {formatCents(result.savingsWithSetCents)} vs {formatCents(result.singlesCents)} separately)
                </small>
              </h3>
              <p className="st-soft">
                You get all six apps with independent keys and free updates. Install only the apps you need.
              </p>
              <div className="st-row">
                <a className="st-btn" href="/checkout?product=devset">
                  Buy Developer set for {formatCents(result.setPriceCents)}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
