"use client";

import { useState } from "react";
import Link from "next/link";
import type { DecisionBrief } from "@/lib/types";
import { useLocalStorageJson } from "@/lib/use-local-storage";

export default function BriefPage() {
  const brief = useLocalStorageJson<DecisionBrief>("thiink:last-brief");
  const [includePrivate, setIncludePrivate] = useState(false);

  if (!brief) {
    return (
      <div className="mx-auto max-w-2xl pt-6">
        <h1 className="font-serif text-4xl tracking-tight">Decision brief</h1>
        <p className="mt-3 text-fog">
          No brief yet — the council API is scaffolded but providers are not wired.
          <Link className="underline" href="/decision/new"> Bring a decision</Link> to see the flow.
        </p>
      </div>
    );
  }

  const shareText = [
    `Thiink decision brief`,
    `Recommendation: ${brief.recommendation} (${brief.confidencePercent}% confidence)`,
    brief.summary,
    `Dissent: ${brief.dissent}`,
    `Next actions: ${brief.nextActions.map((a) => a.action).join(" · ")}`,
    includePrivate ? "(private context included by owner)" : "",
  ].filter(Boolean).join("\n");

  return (
    <div className="mx-auto max-w-2xl space-y-6 pt-6">
      <h1 className="font-serif text-4xl tracking-tight">Decision brief</h1>
      <section className="rounded-2xl border border-white/10 bg-ink-2 p-6">
        <p className="font-mono text-xs uppercase tracking-widest text-fog">
          Recommendation · {brief.confidencePercent}% confidence
        </p>
        <p className="mt-2 font-serif text-2xl">{brief.recommendation}</p>
        <p className="mt-3 text-fog">{brief.summary}</p>
        <p className="mt-3 text-sm text-fog"><strong className="text-snow">Dissent:</strong> {brief.dissent}</p>
        <p className="mt-3 text-sm text-fog">{brief.uncertaintyNote}</p>
      </section>
      <section>
        <h2 className="font-serif text-2xl">Next actions</h2>
        <ol className="mt-3 list-decimal space-y-2 pl-5 text-fog">
          {brief.nextActions.map((a, i) => (
            <li key={i}><span className="text-snow">{a.action}</span> — {a.timeframe}. {a.why}</li>
          ))}
        </ol>
      </section>
      {brief.sources.length > 0 && (
        <section>
          <h2 className="font-serif text-2xl">Sources</h2>
          <ul className="mt-3 space-y-2 text-sm text-fog">
            {brief.sources.map((s, i) => (
              <li key={i}>[{i + 1}] <a className="underline" href={s.url}>{s.title}</a> — {s.claim}</li>
            ))}
          </ul>
        </section>
      )}
      <section className="rounded-2xl border border-white/10 p-5">
        <label className="flex items-center gap-2 text-sm text-fog">
          <input type="checkbox" checked={includePrivate} onChange={(e) => setIncludePrivate(e.target.checked)} />
          Include private context in share text (off by default)
        </label>
        <button
          className="mt-3 rounded-full border border-white/15 px-5 py-2 text-sm"
          onClick={() => navigator.clipboard?.writeText(shareText)}
        >
          Copy shareable brief
        </button>
      </section>
    </div>
  );
}
