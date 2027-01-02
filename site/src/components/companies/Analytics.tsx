"use client";
import Link from "next/link";
import { useMemo, useSyncExternalStore } from "react";
import { companies, companyQuestions } from "@/content/companies";
import { useMounted } from "@/lib/client-store";
import {
  readLocalProgress,
  subscribeProgress,
  useProgressSync,
  type ProgressMap,
} from "@/lib/company-progress";

const score = (g: string) => (g === "Nailed it" ? 1 : g === "Partial" ? 0.5 : 0);
/* Exact id set: stale/fabricated local or remote ids are pruned from sync
 * and never counted here. Module-level so its identity is stable. */
const VALID_IDS: ReadonlySet<string> = new Set(companyQuestions.map((q) => q.id));
const COMPANY_NAME = new Map(companies.map((c) => [c.slug, c.name]));

export function Analytics() {
  const mounted = useMounted();
  const localJson = useSyncExternalStore(
    subscribeProgress,
    () => JSON.stringify(readLocalProgress(VALID_IDS)), () => "{}");
  const map: ProgressMap = useMemo(() => JSON.parse(localJson), [localJson]);
  const { status: syncStatus, retry } = useProgressSync(VALID_IDS);

  const { graded, topics, types, weak, nextQ, nextIsRedo } = useMemo(() => {
    const gradedQs = companyQuestions.filter((q) => map[q.id]);
    const by = (k: "topic" | "type") => {
      const m = new Map<string, { n: number; s: number }>();
      for (const q of gradedQs) {
        const e = m.get(q[k]) || { n: 0, s: 0 };
        e.n++; e.s += score(map[q.id]); m.set(q[k], e);
      }
      return [...m.entries()]
        .map(([name, e]) => ({ name, ...e, pct: Math.round((e.s / e.n) * 100) }))
        .sort((a, b) => a.pct - b.pct || b.n - a.n);
    };
    const topicRows = by("topic");
    const weakTopics = topicRows.filter((t) => t.pct < 70).slice(0, 3);
    /* Next-question fallback chain: ungraded in the weakest topic, then the
     * next weak topics, then any ungraded question, then — when everything
     * is graded — a redo of the weakest-graded question. The old code
     * stopped at the first step and showed nothing when that topic was
     * exhausted. */
    let next = undefined as typeof companyQuestions[number] | undefined;
    let redo = false;
    for (const t of weakTopics) {
      next = companyQuestions.find((q) => q.topic === t.name && !map[q.id]);
      if (next) break;
    }
    next ??= companyQuestions.find((q) => !map[q.id]);
    if (!next && gradedQs.length) {
      redo = true;
      next = [...gradedQs].sort((a, b) =>
        score(map[a.id]) - score(map[b.id])
        || (topicRows.findIndex((t) => t.name === a.topic)
          - topicRows.findIndex((t) => t.name === b.topic)))[0];
    }
    return {
      graded: gradedQs, topics: topicRows, types: by("type"),
      weak: weakTopics, nextQ: next, nextIsRedo: redo,
    };
  }, [map]);

  const signIn = (
    <Link className="text-machine underline underline-offset-4"
      href={`/signin/?next=${encodeURIComponent("/companies/#progress")}`}>sign in</Link>
  );
  /* Neutral while sync is unknown: never flash "sign in to sync" at a
   * signed-in user, nor "synced" before the server has confirmed. */
  const syncNote = (() => {
    switch (syncStatus) {
      case "account": return <>synced to your account</>;
      case "device": return <>saved on this device — {signIn} to sync</>;
      case "failed": return <>saved on this device — account sync didn&apos;t finish, it will retry</>;
      case "auth-error": return <>saved on this device — your session couldn&apos;t be verified, {signIn} again to sync</>;
      case "unsaved": return <>couldn&apos;t save on this device (storage full or blocked) — {signIn} to keep grades on your account</>;
      default: return <>checking sync…</>;
    }
  })();
  const retryButton = (syncStatus === "failed" || syncStatus === "auth-error") && (
    <>{" "}<button type="button" onClick={() => void retry()}
      className="min-h-11 px-1 text-machine underline underline-offset-4">Retry sync</button></>
  );

  return (
    <section aria-labelledby="progress-heading" className="scroll-mt-28 pt-20">
      <p className="eyebrow">Your training</p>
      <h2 id="progress-heading" className="display-2 mt-3 text-snow">Where you stand.</h2>
      {!mounted ? (
        /* Hydration-neutral: the server cannot know local grades, so it
           must not claim there are none. */
        <p className="lead mt-4 max-w-2xl" aria-busy="true">Loading your progress…</p>
      ) : graded.length === 0 ? (
        <p className="lead mt-4 max-w-2xl">
          No self-grades yet. Solve a question, open the editorial, grade yourself honestly —
          weakness analytics and a next-question pick appear here. Progress is {syncNote}.{retryButton}
        </p>
      ) : (
        <>
          <p className="lead mt-4 max-w-2xl">
            {graded.length} of {companyQuestions.length} graded · {syncNote}.{retryButton}{" "}
            Weakest first, because that is where the loop is won.
          </p>
          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {([["By topic", topics], ["By round type", types]] as const).map(([label, rows]) => (
              <div key={label} className="card p-6">
                <h3 className="font-serif text-2xl text-snow">{label}</h3>
                <ul className="mt-4 space-y-3">
                  {rows.map((r) => (
                    <li key={r.name}>
                      <span className="flex justify-between text-sm"><span className="text-fog">{r.name}</span><span className="text-faint">{r.pct}% · {r.n} graded</span></span>
                      <span className="weak-bar" role="img" aria-label={`${r.name} ${r.pct} percent`}><span style={{ width: `${r.pct}%` }} /></span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          {nextQ && (
            <p className="mt-6 text-fog">
              {nextIsRedo ? "Everything graded — redo the weakest rep" : "Next best rep"}
              {weak.length && !nextIsRedo ? <> — weakest topic <strong className="text-snow">{weak[0].name}</strong></> : ""}:{" "}
              <Link className="text-machine underline underline-offset-4" href={`/companies/question/${nextQ.id}/`}>{nextQ.title}</Link>{" "}
              <span className="text-faint">({COMPANY_NAME.get(nextQ.company) ?? nextQ.company} · {nextQ.minutes} min{nextIsRedo ? ` · last grade ${map[nextQ.id]}` : ""})</span>
            </p>
          )}
        </>
      )}
    </section>
  );
}
