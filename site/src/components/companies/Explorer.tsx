"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { companies, companyQuestions } from "@/content/companies";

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

type FilterOption = { value: string; label: string; count?: number };

/* Premium accessible dropdown replacing the native select element (whose OS
   chrome, cramped counts-in-label and unstyled chevron broke the theme).
   Button + listbox: arrows/Home/End move, Enter/Space choose, Esc closes,
   typeahead jumps, counts sit right-aligned, zero-count options disable,
   panel flips to right-align near the viewport edge. */
function FilterSelect({ label, value, options, onChange }: {
  label: string; value: string; options: FilterOption[]; onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [alignRight, setAlignRight] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeBuf = useRef({ text: "", at: 0 });
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const selected = options.find(o => o.value === value) ?? options[0];
  const isSet = value !== "all";
  const enabled = (o: FilterOption) => o.value === "all" || o.value === value || (o.count ?? 1) > 0;

  const firstEnabled = options.findIndex(o => enabled(o));
  const lastEnabled = options.reduce((last, o, i) => (enabled(o) ? i : last), Math.max(0, firstEnabled));
  // Counts can shift under an open list; never let the active descendant
  // rest on a disabled option.
  const active = enabled(options[activeIdx] ?? options[0]) ? activeIdx : Math.max(0, firstEnabled);
  const openList = (fromEnd = false) => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (rect) setAlignRight(rect.left + Math.min(320, window.innerWidth - 32) > window.innerWidth - 16);
    const sel = Math.max(0, options.findIndex(o => o.value === value));
    setActiveIdx(fromEnd ? lastEnabled : sel);
    setOpen(true);
  };
  const close = (focus = true) => { setOpen(false); if (focus) btnRef.current?.focus(); };
  const choose = (o: FilterOption) => { if (!enabled(o)) return; onChange(o.value); close(); };
  const move = (dir: 1 | -1) => setActiveIdx(() => {
    let n = active;
    for (let step = 0; step < options.length; step++) {
      n = (n + dir + options.length) % options.length;
      if (enabled(options[n])) break;
    }
    return n;
  });

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector(`[data-idx="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [open, active]);
  useEffect(() => {
    if (!open) return;
    const onDoc = (e: PointerEvent) => { if (!rootRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("pointerdown", onDoc);
    return () => document.removeEventListener("pointerdown", onDoc);
  }, [open]);

  const onKey = (e: React.KeyboardEvent) => {
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); openList(e.key === "ArrowUp"); }
      return;
    }
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Home") { e.preventDefault(); setActiveIdx(Math.max(0, firstEnabled)); }
    else if (e.key === "End") { e.preventDefault(); setActiveIdx(lastEnabled); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(options[active]); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1) {
      const now = Date.now();
      typeBuf.current = { text: now - typeBuf.current.at > 700 ? e.key : typeBuf.current.text + e.key, at: now };
      const hit = options.findIndex(o => enabled(o) && o.label.toLowerCase().startsWith(typeBuf.current.text.toLowerCase()));
      if (hit >= 0) setActiveIdx(hit);
    }
  };

  return (
    <div ref={rootRef} className="relative min-w-0">
      <span id={`fs-${uid}-label`} className="sr-only">{label}</span>
      <button ref={btnRef} type="button" aria-haspopup="listbox" aria-expanded={open}
        aria-controls={`fs-${uid}-list`} aria-labelledby={`fs-${uid}-label fs-${uid}-value`}
        onClick={() => (open ? close(false) : openList())} onKeyDown={onKey}
        className={`filter-select ${isSet ? "filter-select-set" : ""}`}>
        {isSet && <span aria-hidden="true" className="filter-select-dot" />}
        <span className="min-w-0 flex-1 truncate text-left"><span aria-hidden="true" className="text-faint">{label} · </span><span id={`fs-${uid}-value`}>{selected.label}</span></span>
        {selected.count !== undefined && isSet && <span className="filter-select-count">{selected.count}</span>}
        <svg aria-hidden="true" viewBox="0 0 16 16" className={`filter-select-chevron ${open ? "filter-select-chevron-open" : ""}`}>
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul ref={listRef} id={`fs-${uid}-list`} role="listbox" aria-labelledby={`fs-${uid}-label`}
          aria-activedescendant={`fs-${uid}-opt-${active}`}
          className={`filter-menu ${alignRight ? "filter-menu-right" : ""}`}>
          {options.map((o, i) => {
            const off = !enabled(o);
            return (
              <li key={o.value} id={`fs-${uid}-opt-${i}`} data-idx={i} role="option"
                aria-selected={o.value === value} aria-disabled={off || undefined}
                onMouseEnter={() => !off && setActiveIdx(i)} onClick={() => choose(o)}
                className={`filter-option ${i === active ? "filter-option-active" : ""} ${off ? "filter-option-off" : ""}`}>
                <span aria-hidden="true" className="filter-option-check">{o.value === value ? "✓" : ""}</span>
                <span className="min-w-0 flex-1 truncate">{o.label}</span>
                {o.count !== undefined && <span className="filter-select-count">{o.count}</span>}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function Pagination({ label, current, totalPages, onPage }: {
  label: string; current: number; totalPages: number; onPage: (p: number) => void;
}) {
  if (totalPages <= 1) return null;
  return (
    <nav aria-label={label} className="mt-8 flex flex-wrap items-center justify-center gap-1.5">
      <span className="sr-only" role="status">Page {current} of {totalPages}</span>
      <button type="button" disabled={current <= 1} onClick={() => onPage(current - 1)} aria-label="Previous page"
        className="inline-flex min-h-11 items-center rounded-full px-4 text-sm text-fog transition hover:text-snow disabled:cursor-not-allowed disabled:opacity-35">← Prev</button>
      {pageWindow(current, totalPages).map((p, i) => p === "…"
        ? <span key={`e${i}`} aria-hidden="true" className="px-1 text-faint">…</span>
        : <button key={p} type="button" onClick={() => onPage(p)} aria-label={`Page ${p}`} aria-current={p === current ? "page" : undefined}
            className={`page-btn inline-flex min-h-11 min-w-11 items-center justify-center rounded-full px-3 text-sm ${p === current ? "page-btn-current font-semibold" : "text-fog hover:text-snow"}`}>{p}</button>)}
      <button type="button" disabled={current >= totalPages} onClick={() => onPage(current + 1)} aria-label="Next page"
        className="inline-flex min-h-11 items-center rounded-full px-4 text-sm text-fog transition hover:text-snow disabled:cursor-not-allowed disabled:opacity-35">Next →</button>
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
  const [moreOverride, setMoreOverride] = useState<boolean | null>(null);
  const page = pageOverride ?? initialPage;
  const topRef = useRef<HTMLElement>(null);

  const name = (slug: string) => companies.find(c => c.slug === slug)?.name || slug;
  // Trim + tokenise: every token must hit somewhere in the question's
  // title, prompt or metadata (company, role, topic, difficulty, type,
  // recency, frequency), so " google  ranking " and "system-design" work.
  const tokens = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean);
  const matchesQuery = (q: typeof companyQuestions[number]) => {
    if (!tokens.length) return true;
    const haystack = [q.title, q.prompt, name(q.company), q.company, q.role, q.topic,
      q.difficulty, q.type, q.recency, q.frequency]
      .join(" ").toLowerCase().replace(/[^a-z0-9]+/g, " ");
    return tokens.every(t => haystack.includes(t));
  };
  const matches = (q: typeof companyQuestions[number], skip?: string) =>
    (skip==="company"||company==="all"||q.company===company)&&(skip==="role"||role==="all"||q.role===role)&&
    (skip==="topic"||topic==="all"||q.topic===topic)&&(skip==="difficulty"||diff==="all"||q.difficulty===diff)&&
    (skip==="type"||type==="all"||q.type===type)&&(skip==="recency"||rec==="all"||q.recency===rec)&&
    matchesQuery(q);
  const facet = (k:"company"|"role"|"topic"|"difficulty"|"type"|"recency", v:string) =>
    companyQuestions.filter(q=>matches(q,k)&&q[k]===v).length;
  const list = companyQuestions.filter(q => matches(q));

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

  const opts = (allLabel: string, values: string[], k: "company" | "role" | "topic" | "difficulty" | "type" | "recency", labelOf: (v: string) => string = v => v): FilterOption[] =>
    [{ value: "all", label: allLabel }, ...values.map(v => ({ value: v, label: labelOf(v), count: facet(k, v) }))];
  const pick = (set: (v: string) => void) => (v: string) => { set(v); resetPage(); };
  const active = [company !== (fixedCompany || "all"), role !== "all", topic !== "all", diff !== "all", type !== "all", rec !== "all", tokens.length > 0].filter(Boolean).length;
  const clear = () => { setCompany(fixedCompany || "all"); setRole("all"); setTopic("all"); setDiff("all"); setType("all"); setRec("all"); setQuery(""); resetPage(); };

  const secondaryActive = [diff !== "all", type !== "all", rec !== "all"].filter(Boolean).length;
  const showMore = moreOverride ?? secondaryActive > 0;
  return <section aria-label="Question bank" ref={topRef} className="scroll-mt-24">
    <div className="border-t border-white/10 pt-6">
      <div className={`grid gap-3 lg:items-center ${fixedCompany ? "lg:grid-cols-[1.4fr_1fr_1fr_auto]" : "lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]"}`}>
        <label className="block min-w-0">
          <span className="sr-only">Search</span>
          <span className="filter-search">
            <svg aria-hidden="true" viewBox="0 0 16 16" className="filter-search-icon"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6"/><path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/></svg>
            <input aria-label="Search questions" placeholder="Search — batching, ranking, leakage…" value={query} onChange={e => { setQuery(e.target.value); resetPage(); }} className="filter-search-input" />
            {query && <button type="button" aria-label="Clear search" onClick={() => { setQuery(""); resetPage(); }} className="filter-search-clear">×</button>}
          </span>
        </label>
        <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-3 lg:contents">
          {!fixedCompany && <FilterSelect label="Company" value={company} onChange={pick(setCompany)} options={opts("All", companies.map(c => c.slug), "company", name)} />}
          <FilterSelect label="Role" value={role} onChange={pick(setRole)} options={opts("All", uniq("role"), "role")} />
          <FilterSelect label="Topic" value={topic} onChange={pick(setTopic)} options={opts("All", uniq("topic"), "topic")} />
        </div>
        <button type="button" aria-expanded={showMore} aria-controls="explorer-more-filters"
          onClick={() => setMoreOverride(!showMore)}
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm text-fog transition hover:text-snow">
          More filters{secondaryActive > 0 ? ` (${secondaryActive})` : ""}
          <svg aria-hidden="true" viewBox="0 0 16 16" className={`filter-select-chevron ${showMore ? "filter-select-chevron-open" : ""}`}><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      </div>
      {showMore && <div id="explorer-more-filters" className="mt-3 grid grid-cols-1 gap-3 min-[480px]:grid-cols-3 lg:max-w-3xl">
        <FilterSelect label="Difficulty" value={diff} onChange={pick(setDiff)} options={opts("Any", uniq("difficulty"), "difficulty")} />
        <FilterSelect label="Type" value={type} onChange={pick(setType)} options={opts("Any", uniq("type"), "type")} />
        <FilterSelect label="Recency" value={rec} onChange={pick(setRec)} options={opts("Any", uniq("recency"), "recency")} />
      </div>}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <p className="text-sm text-faint" role="status">
          {list.length} {list.length === 1 ? "question" : "questions"}{totalPages > 1 ? ` · page ${current} of ${totalPages}` : ""}
        </p>
        {active > 0 && <span className="flex flex-wrap items-center gap-2">
          {[["Company",company!=="all"&&!fixedCompany?name(company):null,()=>setCompany(fixedCompany||"all")],["Role",role!=="all"?role:null,()=>setRole("all")],["Topic",topic!=="all"?topic:null,()=>setTopic("all")],["Difficulty",diff!=="all"?diff:null,()=>setDiff("all")],["Type",type!=="all"?type:null,()=>setType("all")],["Recency",rec!=="all"?rec:null,()=>setRec("all")],["Search",query.trim()||null,()=>setQuery("")]].filter(([,v])=>v).map(([k,v,fn])=>(
            <button key={k as string} type="button" onClick={()=>{(fn as ()=>void)();resetPage();}} className="filter-pill" aria-label={`Remove ${k} filter ${v}`}>{v as string} ×</button>))}
          <button type="button" onClick={clear} className="min-h-11 px-2 text-sm text-fog underline-offset-4 transition hover:text-snow hover:underline">Clear all</button></span>}
      </div>
    </div>
    <ul className="mt-2 divide-y divide-white/[0.07] border-b border-white/10">
      {pageItems.map(q => <li key={q.id}>
        <Link href={`/companies/question/${q.id}/`} className="row-hover group grid gap-2 rounded-lg px-2 py-6 transition hover:bg-white/[0.03] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:px-4">
          <span className="min-w-0">
            <span className="block font-serif text-[1.45rem] leading-snug text-snow group-hover:underline group-hover:underline-offset-4">{q.title}</span>
            <span className="mt-1.5 line-clamp-2 block max-w-3xl text-sm leading-6 text-fog">{q.prompt}</span>
            <span className="mt-3 block text-[0.8125rem] text-faint">
              {name(q.company)} · {q.role} · {q.topic} · {q.difficulty} · {q.minutes} min
            </span>
          </span>
          <span aria-hidden="true" className="hidden text-faint transition group-hover:translate-x-0.5 group-hover:text-snow sm:block">→</span>
        </Link></li>)}
      {list.length === 0 && <li className="py-10 text-fog">No questions match. Loosen one filter — real loops are narrower than this bank. <button type="button" onClick={clear} className="text-machine underline underline-offset-4">Clear filters</button></li>}
    </ul>
    <Pagination label="Question pages" current={current} totalPages={totalPages} onPage={p => setPage(p)} />
  </section>;
}
