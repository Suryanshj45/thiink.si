"use client";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { companies, companyQuestions } from "@/content/companies";
import { useMounted } from "@/lib/client-store";
import { readLocalProgress, subscribeProgress } from "@/lib/company-progress";
import { Practice } from "./Practice";

const TURNS: Array<[string, string[]]> = [
  ["Screen", ["Fundamentals", "Case"]],
  ["ML coding", ["ML coding"]],
  ["System design", ["System design"]],
  ["Case", ["Case", "SQL"]],
  ["Bar raiser", ["System design", "Case", "Fundamentals"]],
];

/* The loop in progress (company, turn, finished turns) survives a reload.
 * A ?company= in the URL wins over the saved loop when it names a
 * different company; naming the same company resumes where you left off. */
const MOCK_KEY = "thiink-companies-mock-v1";
type MockState = { slug: string; turn: number; done: boolean[] };
function initialMockState(): MockState & { invalidSlug: string | null } {
  const fallback: MockState = { slug: "google", turn: 0, done: [] };
  if (typeof window === "undefined") return { ...fallback, invalidSlug: null };
  const urlSlug = new URLSearchParams(window.location.search).get("company") || "";
  let saved: MockState | null = null;
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(MOCK_KEY) || "null");
    if (raw && typeof raw === "object") {
      const s = raw as Partial<MockState>;
      if (typeof s.slug === "string" && companies.some((c) => c.slug === s.slug)) {
        saved = {
          slug: s.slug,
          turn: typeof s.turn === "number"
            ? Math.min(Math.max(0, Math.floor(s.turn)), TURNS.length - 1) : 0,
          done: Array.isArray(s.done) ? s.done.map((d) => d === true) : [],
        };
      }
    }
  } catch { /* storage blocked: fresh loop */ }
  if (urlSlug && !companies.some((c) => c.slug === urlSlug)) {
    return { ...(saved ?? fallback), invalidSlug: urlSlug };
  }
  if (urlSlug && saved?.slug !== urlSlug) {
    return { slug: urlSlug, turn: 0, done: [], invalidSlug: null };
  }
  if (saved) return { ...saved, invalidSlug: null };
  return { slug: urlSlug || fallback.slug, turn: 0, done: [], invalidSlug: null };
}

export function MockLoop() {
  const mounted = useMounted();
  const [initial] = useState(initialMockState);
  const [slug, setSlug] = useState(initial.slug);
  const [turn, setTurn] = useState(initial.turn);
  const [done, setDone] = useState<boolean[]>(initial.done);
  const [invalidSlug, setInvalidSlug] = useState<string | null>(initial.invalidSlug);
  const turnSectionRef = useRef<HTMLElement>(null);
  // A turn also counts as done once its question has a self-grade, even if
  // the user navigated by the turn cards instead of "Finish turn".
  const gradesJson = useSyncExternalStore(
    subscribeProgress, () => JSON.stringify(readLocalProgress()), () => "{}");
  const grades = useMemo(() => JSON.parse(gradesJson) as Record<string, string>, [gradesJson]);

  const company = companies.find((c) => c.slug === slug) || companies[0];
  const sequence = useMemo(() => {
    const pool = companyQuestions.filter((q) => q.company === company.slug);
    const used = new Set<string>();
    return TURNS.map(([label, types]) => {
      const q = pool.find((x) => types.includes(x.type) && !used.has(x.id))
        || pool.find((x) => !used.has(x.id)) || pool[0];
      used.add(q.id);
      return { label, q };
    });
  }, [company.slug]);
  const cur = sequence[turn];
  const totalMin = sequence.reduce((a, s) => a + s.q.minutes, 0);
  const turnDone = sequence.map((s, i) => !!done[i] || !!grades[s.q.id]);

  useEffect(() => {
    try {
      localStorage.setItem(MOCK_KEY, JSON.stringify({ slug, turn, done } satisfies MockState));
    } catch { /* convenience only */ }
  }, [slug, turn, done]);

  const pickCompany = (next: string) => {
    setSlug(next);
    setTurn(0);
    setDone([]);
    setInvalidSlug(null);
    const url = new URL(window.location.href);
    url.searchParams.set("company", next);
    window.history.replaceState(null, "", url);
  };
  /* Turn changes move scroll and focus to the new turn's heading: without
   * this the user is left at the bottom buttons (or on an unmounted
   * control) staring at the previous turn's position. */
  const goToTurn = (i: number, markDone = false) => {
    if (markDone) {
      setDone((d) => { const n = [...d]; n[turn] = true; return n; });
    }
    setTurn(i);
    requestAnimationFrame(() => {
      const el = turnSectionRef.current;
      if (!el) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      el.focus({ preventScroll: true });
    });
  };

  if (!mounted) {
    // Hydration-neutral: the server cannot know the URL company or the
    // saved loop, so it must not flash the Google loop first.
    return <p className="text-fog" aria-busy="true">Loading your loop…</p>;
  }
  return (
    <div>
      <p className="lead max-w-2xl">A full {company.name} loop, sequenced like the real thing: {sequence.map((s) => s.label).join(" → ")}. About {totalMin} minutes of mock clock. Grade each turn honestly; analytics update as you go.</p>
      {invalidSlug && (
        <p role="status" className="mt-4 max-w-2xl rounded-xl border border-human/40 bg-human/10 px-4 py-3 text-sm leading-6 text-fog">
          “{invalidSlug}” isn&apos;t a company loop here, so this is the {company.name} loop instead. Pick another loop below.
        </p>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <label htmlFor="mock-company" className="text-sm text-faint">Company loop</label>
        <select id="mock-company" value={company.slug} onChange={(e) => pickCompany(e.target.value)}
          className="field-input min-h-11 rounded-xl border border-white/15 bg-white/[0.03] px-3 text-base text-snow sm:text-sm">
          {companies.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
        </select>
      </div>
      <ol className="mock-turns" aria-label="Mock loop turns">
        {sequence.map((s, i) => (
          <li key={s.label} aria-current={i === turn ? "step" : undefined} className={i === turn ? "mock-turn mock-turn-on" : "mock-turn"}>
            {/* The whole card is the tap target, not just the text. */}
            <button type="button" onClick={() => goToTurn(i)} className="mock-turn-btn"
              aria-label={`Turn ${i + 1}: ${s.label}${turnDone[i] ? ", done" : ""}`}>
              <span className="loop-turn-n">{i + 1}</span> {s.label}{turnDone[i] ? " ✓" : ""}
              <span className="block text-xs text-faint">{s.q.type} · {s.q.minutes} min</span>
            </button>
          </li>
        ))}
      </ol>
      <section ref={turnSectionRef} tabIndex={-1} aria-label={`${cur.label} turn`}
        className="paper paper-sheet mt-8 scroll-mt-28 rounded-[1.5rem] p-7 outline-none sm:p-10">
        <p className="eyebrow paper-eyebrow">Turn {turn + 1} of {sequence.length} · {cur.label} · {company.name}</p>
        <h2 className="display-2 mt-3">{cur.q.title}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8">{cur.q.prompt}</p>
        <p className="mt-3 text-sm paper-muted">{cur.q.role} · {cur.q.topic} · {cur.q.difficulty}</p>
      </section>
      <div className="mt-8">
        <Practice key={`${company.slug}-${cur.q.id}`} q={cur.q}
          signInNext={`/companies/mock/?company=${company.slug}`} />
      </div>
      <div className="mt-8 flex flex-wrap gap-3">
        <button type="button" disabled={turn === 0} onClick={() => goToTurn(turn - 1)} className="btn btn-secondary min-h-11 px-4 text-sm disabled:opacity-40">← Previous turn</button>
        {turn < sequence.length - 1
          ? <button type="button" onClick={() => goToTurn(turn + 1, true)} className="btn btn-primary min-h-11 px-4 text-sm">Finish turn, next →</button>
          : <Link href="/companies/#progress" className="btn btn-primary min-h-11 px-4 text-sm">Finish loop — see where you stand</Link>}
        <Link href={`/companies/${company.slug}/`} className="btn btn-ghost min-h-11 px-4 text-sm">Back to {company.name}</Link>
      </div>
    </div>
  );
}
