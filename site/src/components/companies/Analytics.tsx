"use client";
import Link from "next/link";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { companies, companyQuestions } from "@/content/companies";
import { readLocalProgress, subscribeProgress, syncProgress, type ProgressMap, type ProgressSyncStatus } from "@/lib/company-progress";

const score = (g: string) => (g === "Nailed it" ? 1 : g === "Partial" ? 0.5 : 0);

export function Analytics() {
  const localJson = useSyncExternalStore(
    subscribeProgress,
    () => JSON.stringify(readLocalProgress()), () => "{}");
  const map: ProgressMap = useMemo(() => JSON.parse(localJson), [localJson]);
  const [syncStatus, setSyncStatus] = useState<ProgressSyncStatus | null>(null);
  useEffect(() => { syncProgress().then((r) => setSyncStatus(r.status)); }, []);
  const syncNote = syncStatus === "account"
    ? "synced to your account"
    : syncStatus === "failed"
      ? "saved on this device — account sync didn't finish, it will retry"
      : "saved on this device — sign in to sync";
  const graded = useMemo(() => companyQuestions.filter((q) => map[q.id]), [map]);
  const by = (k: "topic" | "type" | "company") => {
    const m = new Map<string, { n: number; s: number }>();
    for (const q of graded) { const e = m.get(q[k]) || { n: 0, s: 0 }; e.n++; e.s += score(map[q.id]); m.set(q[k], e); }
    return [...m.entries()].map(([name, e]) => ({ name, ...e, pct: Math.round((e.s / e.n) * 100) }))
      .sort((a, b) => a.pct - b.pct || b.n - a.n);
  };
  const topics = by("topic"), types = by("type");
  const weak = topics.filter((t) => t.pct < 70).slice(0, 3);
  const nextQ = weak.length
    ? companyQuestions.find((q) => q.topic === weak[0].name && !map[q.id])
    : companyQuestions.find((q) => !map[q.id]);
  const name = (s: string) => companies.find((c) => c.slug === s)?.name || s;
  return (
    <section aria-labelledby="progress-heading" className="scroll-mt-28 pt-20">
      <p className="eyebrow">Your training</p>
      <h2 id="progress-heading" className="display-2 mt-3 text-snow">Where you stand.</h2>
      {graded.length === 0 ? (
        <p className="lead mt-4 max-w-2xl">No self-grades yet. Solve a question, open the editorial, grade yourself honestly — weakness analytics and a next-question pick appear here. {syncStatus === "account" ? "Synced to your account." : syncStatus === "failed" ? "Saved on this device; account sync didn't finish and will retry." : "Saved on this device; sign in to sync across devices."}</p>
      ) : (
        <>
          <p className="lead mt-4 max-w-2xl">{graded.length} of {companyQuestions.length} graded · {syncNote}. Weakest first, because that is where the loop is won.</p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {[["By topic", topics], ["By round type", types]].map(([label, rows]) => (
              <div key={label as string} className="card p-6">
                <h3 className="font-serif text-2xl text-snow">{label as string}</h3>
                <ul className="mt-4 space-y-3">
                  {(rows as ReturnType<typeof by>).map((r) => (
                    <li key={r.name}>
                      <span className="flex justify-between text-sm"><span className="text-fog">{r.name}</span><span className="text-faint">{r.pct}% · {r.n} graded</span></span>
                      <span className="weak-bar" role="img" aria-label={`${r.name} ${r.pct} percent`}><span style={{ width: `${r.pct}%` }} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {nextQ && <p className="mt-6 text-fog">Next best rep{weak.length ? <> — weakest topic <strong className="text-snow">{weak[0].name}</strong></> : ""}: <Link className="text-machine underline underline-offset-4" href={`/companies/question/${nextQ.id}/`}>{nextQ.title}</Link> <span className="text-faint">({name(nextQ.company)} · {nextQ.minutes} min)</span></p>}
        </>
      )}
    </section>
  );
}
