"use client";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import { companies, companyQuestions } from "@/content/companies";
import { Practice } from "./Practice";

const TURNS: Array<[string, string[]]> = [
  ["Screen", ["Fundamentals", "Case"]],
  ["ML coding", ["ML coding"]],
  ["System design", ["System design"]],
  ["Case", ["Case", "SQL"]],
  ["Bar raiser", ["System design", "Case", "Fundamentals"]],
];
const subscribe = () => () => {};
const slugFromUrl = () => new URLSearchParams(window.location.search).get("company") || "google";

export function MockLoop() {
  const slug = useSyncExternalStore(subscribe, slugFromUrl, () => "google");
  const company = companies.find((c) => c.slug === slug) || companies[0];
  const [turn, setTurn] = useState(0);
  const [done, setDone] = useState<boolean[]>([]);
  const sequence = useMemo(() => {
    const pool = companyQuestions.filter((q) => q.company === company.slug);
    const used = new Set<string>();
    return TURNS.map(([label, types]) => {
      const q = pool.find((x) => types.includes(x.type) && !used.has(x.id)) || pool.find((x) => !used.has(x.id)) || pool[0];
      used.add(q.id);
      return { label, q };
    });
  }, [company.slug]);
  const cur = sequence[turn];
  const totalMin = sequence.reduce((a, s) => a + s.q.minutes, 0);
  return (
    <div>
      <p className="lead max-w-2xl">A full {company.name} loop, sequenced like the real thing: {sequence.map((s) => s.label).join(" → ")}. About {totalMin} minutes of mock clock. Grade each turn honestly; analytics update as you go.</p>
      <ol className="mock-turns" aria-label="Mock loop turns">
        {sequence.map((s, i) => (
          <li key={s.label} aria-current={i === turn ? "step" : undefined} className={i === turn ? "mock-turn mock-turn-on" : "mock-turn"}>
            <button type="button" onClick={() => setTurn(i)} className="min-h-11 text-left">
              <span className="loop-turn-n">{i + 1}</span> {s.label}{done[i] ? " ✓" : ""}<span className="block text-xs text-faint">{s.q.type} · {s.q.minutes} min</span>
            </button>
          </li>
        ))}
      </ol>
      <section aria-label={`${cur.label} turn`} className="paper paper-sheet mt-8 rounded-[1.5rem] p-7 sm:p-10">
        <p className="eyebrow paper-eyebrow">Turn {turn + 1} of {sequence.length} · {cur.label} · {company.name}</p>
        <h2 className="display-2 mt-3">{cur.q.title}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8">{cur.q.prompt}</p>
        <p className="mt-3 text-sm paper-muted">{cur.q.role} · {cur.q.topic} · {cur.q.difficulty}</p>
      </section>
      <div className="mt-8"><Practice key={cur.q.id} q={cur.q} /></div>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" disabled={turn === 0} onClick={() => setTurn(turn - 1)} className="btn btn-secondary min-h-11 px-4 text-sm disabled:opacity-40">← Previous turn</button>
        {turn < sequence.length - 1
          ? <button type="button" onClick={() => { setDone((d) => { const n = [...d]; n[turn] = true; return n; }); setTurn(turn + 1); }} className="btn btn-primary min-h-11 px-4 text-sm">Finish turn, next →</button>
          : <Link href="/companies/#progress" className="btn btn-primary min-h-11 px-4 text-sm">Finish loop — see where you stand</Link>}
        <Link href={`/companies/${company.slug}/`} className="btn btn-ghost min-h-11 px-4 text-sm">Back to {company.name}</Link>
      </div>
    </div>
  );
}
