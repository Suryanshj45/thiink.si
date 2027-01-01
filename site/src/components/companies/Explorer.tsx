"use client";
import Link from "next/link";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { companies, companyQuestions } from "@/content/companies";
import { CompanyMark } from "@/components/companies/CompanyMark";

const PAGE_SIZE = 12;
const uniq = (k: "role" | "topic" | "difficulty" | "type" | "recency") => [...new Set(companyQuestions.map(q => q[k]))].sort();

function pageWindow(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = new Set([1, 2, current - 1, current, current + 1, total - 1, total].filter(p => p >= 1 && p <= total));
  const out: (number | "…")[] = [];
  let prev = 0;
  for (const p of [...keep].sort((a, b) => a - b)) { if (prev && p - prev > 1) out.push("…"); out.push(p); prev = p; }
  return out;
}

function Pagination({ label, current, totalPages, start, shown, total, onPage }: {
  label: string; current: number; totalPages: number; start: number; shown: number; total: number; onPage: (p: number) => void;
}) {
  return (
    <nav aria-label={label} className="mt-5 flex flex-wrap items-center gap-2">
      <button type="button" disabled={current <= 1} onClick={() => onPage(current - 1)} aria-label="Previous page"
        className="btn btn-secondary inline-flex min-h-11 items-center px-4 text-sm disabled:cursor-not-allowed disabled:opacity-40">← Prev</button>
      {pageWindow(current, totalPages).map((p, i) => p === "…"
        ? <span key={`e${i}`} aria-hidden="true" className="px-1 text-faint">…</span>
        : <button key={p} type="button" onClick={() => onPage(p)} aria-label={`Page ${p}`} aria-current={p === current ? "page" : undefined}
            className={`inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border px-3 text-sm ${p === current ? "border-machine bg-machine/15 font-semibold text-snow" : "border-white/10 text-fog hover:bg-white/[0.04] hover:text-snow"}`}>{p}</button>)}
      <button type="button" disabled={current >= totalPages} onClick={() => onPage(current + 1)} aria-label="Next page"
        className="btn btn-secondary inline-flex min-h-11 items-center px-4 text-sm disabled:cursor-not-allowed disabled:opacity-40">Next →</button>
      <span className="ml-1 text-sm text-faint" role="status">
        Page {current} of {totalPages} · showing {total ? start + 1 : 0}–{start + shown} of {total}
      </span>
    </nav>
  );
}

const subscribeNoop = () => () => {};
const urlPage = () => { const p = Number(new URLSearchParams(window.location.search).get("page")); return Number.isInteger(p) && p > 1 ? p : 1; };

export function Explorer({ fixedCompany }: { fixedCompany?: string }) {
  const [company, setCompany] = useState(fixedCompany || "all"), [role, setRole] = useState("all"), [topic, setTopic] = useState("all"),
    [diff, setDiff] = useState("all"), [type, setType] = useState("all"), [rec, setRec] = useState("all"), [query, setQuery] = useState("");
  const initialPage = useSyncExternalStore(subscribeNoop, urlPage, () => 1);
  const [pageOverride, setPageState] = useState<number | null>(null);
  const page = pageOverride ?? initialPage;
  const topRef = useRef<HTMLElement>(null);

  const list = useMemo(() => companyQuestions.filter(q =>
    (company === "all" || q.company === company) && (role === "all" || q.role === role) && (topic === "all" || q.topic === topic) &&
    (diff === "all" || q.difficulty === diff) && (type === "all" || q.type === type) && (rec === "all" || q.recency === rec) &&
    (q.title + " " + q.prompt).toLowerCase().includes(query.toLowerCase())), [company, role, topic, diff, type, rec, query]);

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const pageItems = list.slice(start, start + PAGE_SIZE);

  const setPage = (p: number, scroll = true) => {
    const next = Math.min(Math.max(1, p), totalPages);
    setPageState(next);
    const url = new URL(window.location.href);
    if (next > 1) url.searchParams.set("page", String(next)); else url.searchParams.delete("page");
    window.history.replaceState(null, "", url);
    if (scroll) topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const resetPage = () => { setPageState(1); const url = new URL(window.location.href); url.searchParams.delete("page"); window.history.replaceState(null, "", url); };

  const sel = "min-h-11 rounded-lg border border-white/10 bg-ink-2 px-3 text-sm text-snow";
  const name = (s: string) => companies.find(c => c.slug === s)?.name || s;

  return <section aria-label="Question bank" ref={topRef} className="scroll-mt-24">
    <div className="card p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <input aria-label="Search questions" placeholder="Search the bank…" value={query} onChange={e => { setQuery(e.target.value); resetPage(); }} className={`${sel} min-w-52 flex-1`} />
        {!fixedCompany && <select aria-label="Company" className={sel} value={company} onChange={e => { setCompany(e.target.value); resetPage(); }}><option value="all">All companies</option>{companies.map(c => <option key={c.slug} value={c.slug}>{c.name}</option>)}</select>}
        <select aria-label="Role" className={sel} value={role} onChange={e => { setRole(e.target.value); resetPage(); }}><option value="all">All roles</option>{uniq("role").map(v => <option key={v}>{v}</option>)}</select>
        <select aria-label="Topic" className={sel} value={topic} onChange={e => { setTopic(e.target.value); resetPage(); }}><option value="all">All topics</option>{uniq("topic").map(v => <option key={v}>{v}</option>)}</select>
        <select aria-label="Difficulty" className={sel} value={diff} onChange={e => { setDiff(e.target.value); resetPage(); }}><option value="all">Any difficulty</option>{uniq("difficulty").map(v => <option key={v}>{v}</option>)}</select>
        <select aria-label="Type" className={sel} value={type} onChange={e => { setType(e.target.value); resetPage(); }}><option value="all">Any type</option>{uniq("type").map(v => <option key={v}>{v}</option>)}</select>
        <select aria-label="Recency" className={sel} value={rec} onChange={e => { setRec(e.target.value); resetPage(); }}><option value="all">Any recency</option>{uniq("recency").map(v => <option key={v}>{v}</option>)}</select>
      </div>
      <p className="mt-3 text-sm text-faint" role="status">
        {list.length} original adaptations · page {current} of {totalPages} · showing {list.length ? start + 1 : 0}–{start + pageItems.length} · reported patterns, paraphrased · sources on each company page
      </p>
    </div>
    <Pagination label="Question pages, top" current={current} totalPages={totalPages} start={start} shown={pageItems.length} total={list.length} onPage={p => setPage(p)} />
    <ul className="mt-4 divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.08]">
      {pageItems.map(q => <li key={q.id}>
        <Link href={`/companies/question/${q.id}/`} className="row-hover group grid gap-2 bg-surface/60 p-5 transition hover:bg-white/[0.04] sm:grid-cols-[1fr_auto] sm:items-center">
          <span>
            <span className="flex items-center gap-2">
              <CompanyMark name={name(q.company)} slug={q.company} size="sm" />
              <span className="text-xs font-semibold uppercase tracking-[0.09em] text-machine">{q.role}</span>
            </span>
            <span className="mt-2 block text-lg font-semibold text-snow group-hover:underline">{q.title}</span>
            <span className="mt-1 line-clamp-2 block max-w-3xl text-sm leading-6 text-fog">{q.prompt}</span>
          </span>
          <span className="flex flex-wrap gap-2 text-xs text-mist sm:justify-end">
            <span className="chip chip-neutral">{q.topic}</span><span className="chip chip-human">{q.difficulty}</span>
            <span className="chip chip-neutral">{q.type}</span><span className="chip chip-neutral">{q.minutes} min</span><span className="chip chip-neutral">{q.recency}</span>
          </span>
        </Link></li>)}
      {list.length === 0 && <li className="bg-surface/60 p-8 text-fog">No questions match. Loosen one filter — real loops are narrower than this bank.</li>}
    </ul>
    <Pagination label="Question pages, bottom" current={current} totalPages={totalPages} start={start} shown={pageItems.length} total={list.length} onPage={p => setPage(p)} />
  </section>;
}
