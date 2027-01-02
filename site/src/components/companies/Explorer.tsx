"use client";
import Link from "next/link";
import { useEffect, useId, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { companies, companyQuestions, type CompanyQuestion } from "@/content/companies";

const PAGE_SIZE = 12;

/* ---- Precomputed search/facet data --------------------------------------
 * Built once at module load. The old code rebuilt a haystack string for
 * every question on every facet count (hundreds of thousands of string
 * builds per keystroke); now a filter change is one pass over 480 rows
 * with substring checks against precomputed text. */
const COMPANY_NAME = new Map(companies.map((c) => [c.slug, c.name]));
const companyName = (slug: string) => COMPANY_NAME.get(slug) ?? slug;
const uniq = (k: "role" | "topic" | "difficulty" | "type" | "recency") =>
  [...new Set(companyQuestions.map((q) => q[k]))].sort();
const ROLES = uniq("role"), TOPICS = uniq("topic"), DIFFS = uniq("difficulty"),
  TYPES = uniq("type"), RECENCIES = uniq("recency");

type Haystack = { norm: string; raw: string };
const HAYSTACKS = new Map<string, Haystack>(companyQuestions.map((q) => {
  const raw = [q.title, q.prompt, companyName(q.company), q.company, q.role, q.topic,
    q.difficulty, q.type, q.recency, q.frequency].join(" ").toLowerCase();
  return [q.id, { raw, norm: raw.replace(/[^a-z0-9]+/g, " ") }];
}));

/* Query matching: whitespace tokens, every token must hit.
 * - Plain/hyphenated tokens ("ranking", "system-design") match their
 *   alphanumeric parts against the normalized haystack.
 * - Symbol-bearing tokens ("c++", "a/b", "ndcg@k") must match literally in
 *   the raw text or as their joined parts ("cpp"), so "c++" does not
 *   degrade into matching every question containing the letter c.
 * - Symbol-only tokens ("+++") match literally too — normally zero
 *   results with the pill still removable, instead of silently matching
 *   everything while counting as no search at all. */
function tokenMatches(token: string, hay: Haystack): boolean {
  const parts = token.split(/[^a-z0-9]+/).filter(Boolean);
  if (!parts.length) return hay.raw.includes(token);
  if (/[+#@/\\]/.test(token)) {
    // "c++" -> literal, or the spelled-out "cpp"; "a/b" -> literal, or the
    // parts as adjacent words. Never the bare joined parts ("c").
    const expanded = token.replace(/\+/g, "p").replace(/#/g, "sharp").replace(/[^a-z0-9]+/g, "");
    return hay.raw.includes(token)
      || (/[+#]/.test(token) && expanded.length >= 2 && hay.norm.includes(expanded))
      || ` ${hay.norm} `.includes(` ${parts.join(" ")} `);
  }
  return parts.every((p) => hay.norm.includes(p));
}
const queryTokens = (query: string) =>
  query.toLowerCase().split(/\s+/).filter(Boolean).slice(0, 12);

function pageWindow(current: number, total: number): (number | "…")[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const keep = new Set([1, 2, current - 1, current, current + 1, total - 1, total]
    .filter((p) => p >= 1 && p <= total));
  const out: (number | "…")[] = [];
  let prev = 0;
  for (const p of [...keep].sort((a, b) => a - b)) {
    if (prev && p - prev > 1) out.push("…");
    out.push(p); prev = p;
  }
  return out;
}

type FilterOption = { value: string; label: string; count?: number };

/* Premium accessible dropdown replacing the native select element (whose OS
 * chrome, cramped counts-in-label and unstyled chevron broke the theme).
 * Button + listbox: focus moves into the listbox on open so
 * aria-activedescendant lives on the focused element; arrows/Home/End/
 * PageUp/PageDown move, Enter/Space choose, Esc closes back to the button,
 * typeahead jumps, counts sit right-aligned, zero-count options disable.
 * The panel is clamped inside the viewport horizontally and flips above
 * the button when there is not room below. */
function FilterSelect({ label, value, options, onChange }: {
  label: string; value: string; options: FilterOption[]; onChange: (v: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [menuStyle, setMenuStyle] = useState<React.CSSProperties>({});
  const [alignRight, setAlignRight] = useState(false);
  const [flipUp, setFlipUp] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const typeBuf = useRef({ text: "", at: 0 });
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const selected = options.find((o) => o.value === value) ?? options[0];
  const isSet = value !== "all";
  const enabled = (o: FilterOption) => o.value === "all" || o.value === value || (o.count ?? 1) > 0;

  const firstEnabled = options.findIndex((o) => enabled(o));
  const lastEnabled = options.reduce((last, o, i) => (enabled(o) ? i : last), Math.max(0, firstEnabled));
  // Counts can shift under an open list; never let the active descendant
  // rest on a disabled option.
  const active = enabled(options[activeIdx] ?? options[0]) ? activeIdx : Math.max(0, firstEnabled);

  const place = () => {
    const rect = rootRef.current?.getBoundingClientRect();
    if (!rect) return;
    const menuW = Math.min(320, window.innerWidth - 40);
    // Clamp the panel's left edge so it never leaves the viewport, on
    // either side (right-aligning alone overflowed on narrow screens).
    const left = Math.min(
      Math.max(16 - rect.left, 0),
      Math.max(16 - rect.left, window.innerWidth - 16 - menuW - rect.left),
    );
    setMenuStyle({ left });
    setAlignRight(left < 0);
    const menuH = Math.min(304, options.length * 44 + 16);
    const below = window.innerHeight - rect.bottom;
    setFlipUp(below < menuH + 16 && rect.top > below);
  };
  const openList = (fromEnd = false) => {
    place();
    const sel = Math.max(0, options.findIndex((o) => o.value === value));
    setActiveIdx(fromEnd ? lastEnabled : sel);
    setOpen(true);
  };
  const close = (focus = true) => { setOpen(false); if (focus) btnRef.current?.focus(); };
  const choose = (o: FilterOption) => { if (!enabled(o)) return; onChange(o.value); close(); };
  const move = (dir: 1 | -1, steps = 1) => setActiveIdx(() => {
    let n = active;
    for (let s = 0; s < steps; s++) {
      for (let step = 0; step < options.length; step++) {
        n = (n + dir + options.length) % options.length;
        if (enabled(options[n])) break;
      }
    }
    return n;
  });

  useEffect(() => {
    if (!open) return;
    listRef.current?.focus({ preventScroll: true });
    const onDoc = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onResize = () => place();
    document.addEventListener("pointerdown", onDoc);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("pointerdown", onDoc);
      window.removeEventListener("resize", onResize);
    };
    // place is stable enough for the open lifetime of the menu.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);
  useEffect(() => {
    if (!open) return;
    // Scroll the menu itself, never the page behind it.
    const list = listRef.current;
    const item = list?.querySelector<HTMLElement>(`[data-idx="${active}"]`);
    if (!list || !item) return;
    const top = item.offsetTop - list.offsetTop;
    if (top < list.scrollTop) list.scrollTop = top;
    else if (top + item.offsetHeight > list.scrollTop + list.clientHeight) {
      list.scrollTop = top + item.offsetHeight - list.clientHeight;
    }
  }, [open, active]);

  const onButtonKey = (e: React.KeyboardEvent) => {
    if (["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (open) close();
      else openList(e.key === "ArrowUp");
    }
  };
  const onListKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(); }
    else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "PageDown") { e.preventDefault(); move(1, 10); }
    else if (e.key === "PageUp") { e.preventDefault(); move(-1, 10); }
    else if (e.key === "Home") { e.preventDefault(); setActiveIdx(Math.max(0, firstEnabled)); }
    else if (e.key === "End") { e.preventDefault(); setActiveIdx(lastEnabled); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(options[active]); }
    else if (e.key === "Tab") setOpen(false);
    else if (e.key.length === 1) {
      const now = e.timeStamp;
      typeBuf.current = {
        text: now - typeBuf.current.at > 700 ? e.key : typeBuf.current.text + e.key, at: now,
      };
      const hit = options.findIndex((o) =>
        enabled(o) && o.label.toLowerCase().startsWith(typeBuf.current.text.toLowerCase()));
      if (hit >= 0) setActiveIdx(hit);
    }
  };

  return (
    <div ref={rootRef} className="relative min-w-0">
      <span id={`fs-${uid}-label`} className="sr-only">{label}</span>
      <button ref={btnRef} type="button" aria-haspopup="listbox" aria-expanded={open}
        aria-controls={open ? `fs-${uid}-list` : undefined}
        aria-labelledby={`fs-${uid}-label fs-${uid}-value`}
        onClick={() => (open ? close(false) : openList())} onKeyDown={onButtonKey}
        className={`filter-select ${isSet ? "filter-select-set" : ""}`}>
        {isSet && <span aria-hidden="true" className="filter-select-dot" />}
        <span className="min-w-0 flex-1 truncate text-left">
          <span aria-hidden="true" className="text-faint">{label} · </span>
          <span id={`fs-${uid}-value`}>{selected.label}</span>
        </span>
        {selected.count !== undefined && isSet && <span className="filter-select-count">{selected.count}</span>}
        <svg aria-hidden="true" viewBox="0 0 16 16" className={`filter-select-chevron ${open ? "filter-select-chevron-open" : ""}`}>
          <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {open && (
        <ul ref={listRef} id={`fs-${uid}-list`} role="listbox" tabIndex={-1}
          aria-labelledby={`fs-${uid}-label`}
          aria-activedescendant={`fs-${uid}-opt-${active}`}
          onKeyDown={onListKey} style={menuStyle}
          className={`filter-menu ${alignRight ? "filter-menu-right" : ""} ${flipUp ? "filter-menu-up" : ""}`}>
          {options.map((o, i) => {
            const off = !enabled(o);
            return (
              <li key={o.value} id={`fs-${uid}-opt-${i}`} data-idx={i} role="option"
                aria-selected={o.value === value} aria-disabled={off || undefined}
                onMouseEnter={() => !off && setActiveIdx(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(o)}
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

/* ---- Filter state, mirrored to the URL ----------------------------------
 * Every filter (not just page) round-trips through the query string, so a
 * filtered bank is shareable and survives back/forward. Values are
 * validated against the known facets; anything else falls back to "all". */
type FilterState = {
  company: string; role: string; topic: string; diff: string;
  type: string; rec: string; q: string; page: number;
};
const DIMS = ["company", "role", "topic", "diff", "type", "rec"] as const;
type Dim = typeof DIMS[number];
const DIM_VALUES: Record<Dim, string[]> = {
  company: companies.map((c) => c.slug),
  role: ROLES, topic: TOPICS, diff: DIFFS, type: TYPES, rec: RECENCIES,
};
const DIM_PARAM: Record<Dim, string> = {
  company: "company", role: "role", topic: "topic",
  diff: "difficulty", type: "type", rec: "recency",
};
const dimValue = (q: CompanyQuestion, d: Dim) =>
  d === "diff" ? q.difficulty : d === "rec" ? q.recency : q[d];

function parseUrlState(search: string, fixedCompany?: string): FilterState {
  const params = new URLSearchParams(search);
  const pick = (d: Dim) => {
    const v = params.get(DIM_PARAM[d]) || "all";
    return DIM_VALUES[d].includes(v) ? v : "all";
  };
  const page = Number(params.get("page"));
  return {
    company: fixedCompany || pick("company"),
    role: pick("role"), topic: pick("topic"), diff: pick("diff"),
    type: pick("type"), rec: pick("rec"),
    q: (params.get("q") || "").slice(0, 200),
    page: Number.isInteger(page) && page > 1 ? page : 1,
  };
}
function writeUrlState(state: FilterState, fixedCompany?: string) {
  const url = new URL(window.location.href);
  for (const d of DIMS) {
    if (d === "company" && fixedCompany) continue;
    if (state[d] !== "all") url.searchParams.set(DIM_PARAM[d], state[d]);
    else url.searchParams.delete(DIM_PARAM[d]);
  }
  if (state.q.trim()) url.searchParams.set("q", state.q);
  else url.searchParams.delete("q");
  if (state.page > 1) url.searchParams.set("page", String(state.page));
  else url.searchParams.delete("page");
  try { window.history.replaceState(null, "", url); } catch { /* rate-limited: state still applies */ }
}

/* One Explorer per page; the debounce timer lives at module level and is
 * guarded by pathname so a write queued before navigation cannot land on
 * the next page. */
let urlWriteTimer: ReturnType<typeof setTimeout> | null = null;
function scheduleUrlWrite(state: FilterState, fixedCompany?: string) {
  if (urlWriteTimer) clearTimeout(urlWriteTimer);
  const pathname = window.location.pathname;
  urlWriteTimer = setTimeout(() => {
    if (window.location.pathname === pathname) writeUrlState(state, fixedCompany);
  }, 300);
}
function cancelScheduledUrlWrite() {
  if (urlWriteTimer) clearTimeout(urlWriteTimer);
  urlWriteTimer = null;
}

const subscribePop = (onChange: () => void) => {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
};
const urlSearch = () => window.location.search;

export function Explorer({ fixedCompany }: { fixedCompany?: string }) {
  const search = useSyncExternalStore(subscribePop, urlSearch, () => "");
  const [override, setOverride] = useState<FilterState | null>(null);
  const [moreOverride, setMoreOverride] = useState<boolean | null>(null);
  const [topEl, setTopEl] = useState<HTMLElement | null>(null);
  const [statusEl, setStatusEl] = useState<HTMLParagraphElement | null>(null);
  const [searchEl, setSearchEl] = useState<HTMLInputElement | null>(null);
  // Back/forward: drop the local override and re-read the URL.
  useEffect(() => {
    const onPop = () => setOverride(null);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const state = override ?? parseUrlState(search, fixedCompany);
  const { company, role, topic, diff, type, rec, q: query } = state;

  const apply = (next: FilterState, debounceUrl = false) => {
    setOverride(next);
    if (debounceUrl) {
      // Typing: replaceState is rate-limited in some browsers.
      scheduleUrlWrite(next, fixedCompany);
    } else {
      cancelScheduledUrlWrite();
      writeUrlState(next, fixedCompany);
    }
  };
  const setDim = (d: Dim) => (v: string) => apply({ ...state, [d]: v, page: 1 });
  const setQuery = (v: string) => apply({ ...state, q: v.slice(0, 200), page: 1 }, true);
  const clear = (focusStatus = false) => {
    apply({
      company: fixedCompany || "all", role: "all", topic: "all", diff: "all",
      type: "all", rec: "all", q: "", page: 1,
    });
    if (focusStatus) requestAnimationFrame(() => statusEl?.focus({ preventScroll: true }));
  };

  /* One pass: the filtered list plus every facet count. A question counts
   * toward facet d when it passes the query and every other dimension. */
  const tokens = useMemo(() => queryTokens(query), [query]);
  const { list, counts } = useMemo(() => {
    const facetCounts = Object.fromEntries(
      DIMS.map((d) => [d, new Map<string, number>()]),
    ) as Record<Dim, Map<string, number>>;
    const matched: CompanyQuestion[] = [];
    // matches(q,k): q passes the query and every dimension except k —
    // the facet-count predicate, evaluated from the precomputed pass row.
    const passOf = new Map<string, boolean[]>();
    const matches = (q: CompanyQuestion, k: Dim) => {
      const pass = passOf.get(q.id);
      if (!pass) return false;
      const skip = DIMS.indexOf(k);
      return pass.every((p, j) => j === skip || p);
    };
    for (const q of companyQuestions) {
      const hay = HAYSTACKS.get(q.id)!;
      if (!tokens.every((t) => tokenMatches(t, hay))) continue;
      const pass = DIMS.map((d) => state[d] === "all" || dimValue(q, d) === state[d]);
      passOf.set(q.id, pass);
      if (pass.every(Boolean)) matched.push(q);
      for (const k of DIMS) {
        if (matches(q,k)) {
          const v = dimValue(q, k);
          facetCounts[k].set(v, (facetCounts[k].get(v) ?? 0) + 1);
        }
      }
    }
    return { list: matched, counts: facetCounts };
    // state fields are the real dependencies; state identity changes per render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [company, role, topic, diff, type, rec, tokens]);

  const totalPages = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
  const current = Math.min(state.page, totalPages);
  const start = (current - 1) * PAGE_SIZE;
  const pageItems = list.slice(start, start + PAGE_SIZE);

  const setPage = (p: number) => {
    const next = Math.min(Math.max(1, p), totalPages);
    apply({ ...state, page: next });
    /* Pagination focus: scroll back to the bank and land focus on the
     * results status, instead of leaving it on a pagination button that
     * may have moved, disabled, or unmounted. */
    requestAnimationFrame(() => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      topEl?.scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      statusEl?.focus({ preventScroll: true });
    });
  };

  const facet = (d: Dim) => counts[d];
  const opts = (allLabel: string, d: Dim, labelOf: (v: string) => string = (v) => v): FilterOption[] =>
    [{ value: "all", label: allLabel },
      ...DIM_VALUES[d].map((v) => ({ value: v, label: labelOf(v), count: facet(d).get(v) ?? 0 }))];
  const activeCount = [
    company !== (fixedCompany || "all"), role !== "all", topic !== "all",
    diff !== "all", type !== "all", rec !== "all", query.trim().length > 0,
  ].filter(Boolean).length;
  const secondaryActive = [diff !== "all", type !== "all", rec !== "all"].filter(Boolean).length;
  const showMore = moreOverride ?? secondaryActive > 0;

  const pills: Array<{ key: string; label: string; value: string; remove: () => void }> = [
    ...(company !== "all" && !fixedCompany
      ? [{ key: "company", label: "Company", value: companyName(company), remove: () => setDim("company")("all") }] : []),
    ...(role !== "all" ? [{ key: "role", label: "Role", value: role, remove: () => setDim("role")("all") }] : []),
    ...(topic !== "all" ? [{ key: "topic", label: "Topic", value: topic, remove: () => setDim("topic")("all") }] : []),
    ...(diff !== "all" ? [{ key: "diff", label: "Difficulty", value: diff, remove: () => setDim("diff")("all") }] : []),
    ...(type !== "all" ? [{ key: "type", label: "Type", value: type, remove: () => setDim("type")("all") }] : []),
    ...(rec !== "all" ? [{ key: "rec", label: "Recency", value: rec, remove: () => setDim("rec")("all") }] : []),
    ...(query.trim() ? [{ key: "q", label: "Search", value: query.trim(), remove: () => apply({ ...state, q: "", page: 1 }) }] : []),
  ];

  return (
    <section aria-label="Question bank" ref={setTopEl} className="scroll-mt-24">
      <div className="border-t border-white/10 pt-6">
        <div className={`grid gap-3 lg:items-center ${fixedCompany ? "lg:grid-cols-[1.4fr_1fr_1fr_auto]" : "lg:grid-cols-[1.4fr_1fr_1fr_1fr_auto]"}`}>
          <label className="block min-w-0">
            <span className="sr-only">Search</span>
            <span className="filter-search">
              <svg aria-hidden="true" viewBox="0 0 16 16" className="filter-search-icon"><circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
              <input ref={setSearchEl} type="search" aria-label="Search questions"
                placeholder="Search — batching, ranking, leakage…" value={query}
                onChange={(e) => setQuery(e.target.value)} className="filter-search-input" />
              {query && (
                <button type="button" aria-label="Clear search"
                  onClick={() => { apply({ ...state, q: "", page: 1 }); searchEl?.focus(); }}
                  className="filter-search-clear">×</button>
              )}
            </span>
          </label>
          <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-3 lg:contents">
            {!fixedCompany && <FilterSelect label="Company" value={company} onChange={setDim("company")} options={opts("All", "company", companyName)} />}
            <FilterSelect label="Role" value={role} onChange={setDim("role")} options={opts("All", "role")} />
            <FilterSelect label="Topic" value={topic} onChange={setDim("topic")} options={opts("All", "topic")} />
          </div>
          <button type="button" aria-expanded={showMore} aria-controls="explorer-more-filters"
            onClick={() => setMoreOverride(!showMore)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-4 text-sm text-fog transition hover:text-snow">
            More filters{secondaryActive > 0 ? ` (${secondaryActive})` : ""}
            <svg aria-hidden="true" viewBox="0 0 16 16" className={`filter-select-chevron ${showMore ? "filter-select-chevron-open" : ""}`}><path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        {showMore && (
          <div id="explorer-more-filters" className="mt-3 grid grid-cols-1 gap-3 min-[480px]:grid-cols-3 lg:max-w-3xl">
            <FilterSelect label="Difficulty" value={diff} onChange={setDim("diff")} options={opts("Any", "diff")} />
            <FilterSelect label="Type" value={type} onChange={setDim("type")} options={opts("Any", "type")} />
            <FilterSelect label="Recency" value={rec} onChange={setDim("rec")} options={opts("Any", "rec")} />
          </div>
        )}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
          <p ref={setStatusEl} tabIndex={-1} className="text-sm text-faint outline-none" role="status">
            {list.length} {list.length === 1 ? "question" : "questions"}
            {totalPages > 1 ? <> · Page {current} of {totalPages}</> : ""}
          </p>
          {activeCount > 0 && (
            <span className="flex min-w-0 flex-wrap items-center gap-2">
              {pills.map((pill) => (
                <button key={pill.key} type="button" title={`${pill.label}: ${pill.value}`}
                  onClick={() => {
                    pill.remove();
                    // The pill unmounts; keep focus in the filter region.
                    requestAnimationFrame(() => statusEl?.focus({ preventScroll: true }));
                  }}
                  className="filter-pill" aria-label={`Remove ${pill.label} filter ${pill.value}`}>
                  <span className="filter-pill-text">{pill.value}</span> ×
                </button>
              ))}
              <button type="button" onClick={() => clear(true)}
                className="min-h-11 px-2 text-sm text-fog underline-offset-4 transition hover:text-snow hover:underline">Clear all</button>
            </span>
          )}
        </div>
      </div>
      <ul className="mt-2 divide-y divide-white/[0.07] border-b border-white/10">
        {pageItems.map((question) => (
          <li key={question.id}>
            <Link href={`/companies/question/${question.id}/`} className="row-hover group grid gap-2 rounded-lg px-2 py-6 transition hover:bg-white/[0.03] sm:grid-cols-[1fr_auto] sm:items-center sm:gap-8 sm:px-4">
              <span className="min-w-0">
                <span className="block font-serif text-[1.45rem] leading-snug text-snow group-hover:underline group-hover:underline-offset-4">{question.title}</span>
                <span className="mt-1.5 line-clamp-2 block max-w-3xl text-sm leading-6 text-fog">{question.prompt}</span>
                <span className="mt-3 block text-[0.8125rem] text-faint">
                  {companyName(question.company)} · {question.role} · {question.topic} · {question.difficulty} · {question.minutes} min
                </span>
              </span>
              <span aria-hidden="true" className="hidden text-faint transition group-hover:translate-x-0.5 group-hover:text-snow sm:block">→</span>
            </Link>
          </li>
        ))}
        {list.length === 0 && (
          <li className="py-10 text-fog">
            No questions match. Loosen one filter — real loops are narrower than this bank.{" "}
            <button type="button" onClick={() => clear(true)} className="min-h-11 text-machine underline underline-offset-4">Clear filters</button>
          </li>
        )}
      </ul>
      <Pagination label="Question pages" current={current} totalPages={totalPages} onPage={setPage} />
    </section>
  );
}
