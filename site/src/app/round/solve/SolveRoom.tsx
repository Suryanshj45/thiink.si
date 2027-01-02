"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { Announcements } from "@/components/arena/Announcements";
import {
  ContestHeader,
  ProblemNav,
  RoundFacts,
  useProblemKeys,
  WorkspaceGrid,
} from "@/components/arena/ContestWorkspace";
import { DecisionLogForm } from "@/components/arena/DecisionLogForm";
import { ProblemTabs, ProblemView } from "@/components/arena/ProblemView";
import { StandingsTable } from "@/components/arena/StandingsTable";
import {
  AuthCard,
  Loading,
  Notice,
  PrimaryButton,
  Skeleton,
  SecondaryButton,
  inputClass,
  primaryLinkClass,
  secondaryLinkClass,
} from "@/components/arena/form";
import { withNext } from "@/lib/arena";
import {
  errorMessage,
  fetchRoundOverview,
  formatClock,
  formatWhen,
  parseRoundId,
  plural,
  asArray,
  roundPath,
  serverTime,
  solvePath,
  standingsPath,
  unwrap,
  useLoad,
  useNow,
  type ProblemStat,
  type RoundOverview,
  type SolveProblem,
} from "@/lib/rounds";
import { useSession, type Session } from "@/lib/session";
import { supabase } from "@/lib/supabase";

export function SolveRoom() {
  const id = parseRoundId(useSearchParams().get("id"));
  const session = useSession();
  const viewer = session.status === "signed_in" || session.status === "error" ? session.user.id : session.status;
  const ready = id !== null && session.status !== "loading" && session.status !== "unconfigured";
  const load = useCallback(() => fetchRoundOverview(id ?? 0), [id]);
  const { state, reload } = useLoad(ready ? `solve:${id}:${viewer}` : null, load);

  if (id === null) return <SolveMissing />;
  if (session.status === "unconfigured") {
    return <Notice tone="info">The solve room opens once the contest platform is connected.</Notice>;
  }
  if (state.status === "loading") return <Loading label="Loading the solve room…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_found") return <SolveMissing />;
    return (
      <div className="max-w-md space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  return <Room round={state.data.round} offsetMs={state.data.offsetMs} session={session} reload={reload} />;
}

function SolveMissing() {
  return (
    <div className="mx-auto max-w-md">
      <AuthCard
        title="Round not found"
        lead="Check the link: solve rooms look like thiink.si/round/solve/?id=12. Rounds stay hidden until the organizer opens them."
      >
        <Link href="/arena/" className={`${primaryLinkClass} w-full`}>
          See all rounds
        </Link>
      </AuthCard>
    </div>
  );
}

function Room({
  round,
  offsetMs,
  session,
  reload,
}: {
  round: RoundOverview;
  offsetMs: number;
  session: Session;
  reload: () => void;
}) {
  const now = serverTime(useNow(), offsetMs, round.server_now);
  const starts = round.solve_starts_at ? Date.parse(round.solve_starts_at) : null;
  const ends = round.solve_ends_at ? Date.parse(round.solve_ends_at) : null;
  const started = starts !== null && now >= starts;
  // Canonical upsolve predicate, identical to submit_answer in migration
  // 0009: window over + phase solving/finished + a published, due
  // editorial. The editorial_publishes_at schedule date alone does not
  // open upsolve.
  const editorial = useEditorialState(round.id, ends !== null && now > ends);
  const upsolve =
    started && ends !== null && now > ends &&
    (round.phase === "solving" || round.phase === "finished") &&
    editorial.rows.some(
      (e) => e.status === "published" && (e.publish_at === null || now >= Date.parse(e.publish_at)),
    );
  const live = (round.phase === "solving" && started && ends !== null && now <= ends) || upsolve;
  // Problems/standings release on phase + clock (migration 0009), so only
  // ask the database for them once the round is solving/finished.
  const released = round.phase === "solving" || round.phase === "finished";
  const myUserId = session.status === "signed_in" || session.status === "error" ? session.user.id : null;
  const isAdmin = session.status === "signed_in" && !!session.profile?.is_admin;
  // Draft / not-yet-started rounds are sealed in the database for everyone
  // except organizers, so a preview here can only ever be an admin's.
  const adminPreview = isAdmin && (round.phase === "draft" || !released);
  useEffect(() => {
    if (live || round.phase === "finished") return;
    const iv = setInterval(reload, 15000);
    const onVis = () => { if (document.visibilityState === "visible") reload(); };
    document.addEventListener("visibilitychange", onVis); window.addEventListener("focus", reload);
    return () => { clearInterval(iv); document.removeEventListener("visibilitychange", onVis); window.removeEventListener("focus", reload); };
  }, [live, round.phase, reload]);

  return (
    <div>
      <ContestHeader
        round={round}
        now={now}
        live={live}
        isAdmin={isAdmin}
        adminPreview={adminPreview}
        context="solve"
      />
      {adminPreview && (
        <p className="mt-4 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
          <span className="font-medium text-snow">Organizer preview.</span> {round.phase} phase, hidden from
          contestants and the public — this is exactly the solver workspace. Answers are not accepted until the
          round is live; move the phase in the organizer console when ready.
        </p>
      )}

      <div className="pt-6 empty:pt-0">
        <Announcements key={myUserId ?? session.status} roundId={round.id} compact />
      </div>

      {!started && !adminPreview ? (
        <div className="grid items-start gap-10 pt-8 xl:grid-cols-[minmax(0,880px)_288px] xl:justify-center">
          <NotStarted round={round} now={now} starts={starts} session={session} />
          <RoundFacts round={round} />
        </div>
      ) : !released && !adminPreview ? (
        <div className="max-w-2xl pt-8">
          <Notice tone="info">
            The solve window time has arrived, but the organizer hasn&apos;t opened solving yet, so the
            problems stay sealed. This page checks every 15 seconds and opens automatically.
          </Notice>
        </div>
      ) : (
        <>
          {round.phase === "finished" ? (
            <p className="mt-4 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
              This round is finished. Problems stay readable, with setter credit and how many humans solved each one.
            </p>
          ) : !live && !adminPreview ? (
            <p className="mt-4 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
              The solve window {ends !== null && now > ends ? "has closed" : "isn't running right now"}. Problems
              are readable; answers open only while the round is live.
            </p>
          ) : upsolve ? (
            <p className="mt-4 border-l border-white/20 pl-4 text-sm leading-6 text-fog">Upsolve is open. Answers here do not change contest standings.</p>
          ) : live ? (
            <div className="mt-4 text-sm leading-6 [&>div]:border-0 [&>div]:bg-transparent [&>div]:p-0">
              <FairPlayNotice aiAllowed={round.ai_allowed} />
            </div>
          ) : null}
          {editorial.error && ends !== null && now > ends && (
            <div className="max-w-2xl pt-4">
              <Notice tone="error">
                Couldn&apos;t check whether the editorial (and upsolve) is open. Reload the round to try again.
              </Notice>
            </div>
          )}
          <Problems round={round} live={live} session={session} myUserId={myUserId} />
          {round.ai_allowed && session.status !== "signed_out" && (
            <div className="pt-12">
              <DecisionLogForm
                key={myUserId ?? session.status}
                roundId={round.id}
                viewerKey={myUserId ?? session.status}
                closed={ends !== null && now > ends + 24 * 60 * 60 * 1000}
                blockedReason={session.status === "signed_in" && !session.profile ? "Choose your handle before saving a decision log." : session.status === "signed_in" && !round.my_registration?.as_solver && !isAdmin ? "Register as a solver in this round before saving a decision log." : session.status === "error" ? session.message : null}
                editable={(live && !upsolve) || (ends !== null && now <= ends + 24 * 60 * 60 * 1000 && round.phase !== "draft")}
              />
            </div>
          )}
          {round.phase === "finished" && <FinishedStats roundId={round.id} />}
        </>
      )}

      {started && round.phase !== "finished" && (
        <p className="pt-6 text-[13px] text-fog">
          Something look wrong?{" "}
          <button type="button" onClick={reload} className="underline-offset-4 hover:text-snow hover:underline">
            Reload the round
          </button>{" "}
          — the server clock decides every deadline.
        </p>
      )}
    </div>
  );
}

type EditorialRow = { status: string; publish_at: string | null };

/**
 * Editorials for the upsolve predicate. Only fetched once the solve window
 * has ended; refetched on focus and every minute so a just-published
 * editorial opens upsolve without a manual reload. Admins receive drafts
 * too, so callers must filter to published + due (as submit_answer does).
 */
function useEditorialState(roundId: number, needed: boolean) {
  const [rows, setRows] = useState<EditorialRow[]>([]);
  const [error, setError] = useState(false);
  useEffect(() => {
    if (!needed) return;
    let live = true;
    const load = () => {
      const db = supabase() as unknown as {
        rpc: (n: string, a: Record<string, unknown>) => PromiseLike<{
          data: EditorialRow[] | null; error: { code?: string; message?: string } | null;
        }>;
      };
      db.rpc("get_editorials", { p_round_id: roundId }).then(
        ({ data, error: rpcError }) => {
          if (!live) return;
          if (rpcError) {
            setError(true);
          } else {
            setRows(Array.isArray(data) ? data : []);
            setError(false);
          }
        },
        () => live && setError(true),
      );
    };
    load();
    const interval = setInterval(load, 60_000);
    const onVisible = () => {
      if (document.visibilityState === "visible") load();
    };
    window.addEventListener("focus", load);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      live = false;
      clearInterval(interval);
      window.removeEventListener("focus", load);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [roundId, needed]);
  return { rows, error };
}

function NotStarted({
  round,
  now,
  starts,
  session,
}: {
  round: RoundOverview;
  now: number;
  starts: number | null;
  session: Session;
}) {
  const reg = round.my_registration;
  return (
    <section className="space-y-5 rounded-md border border-white/10 bg-white/[0.02] p-6">
      <h2 className="text-2xl font-semibold text-snow">
        {round.phase === "draft" ? "Still being prepared" : "The solve round hasn't started"}
      </h2>
      {starts !== null && round.solve_starts_at ? (
        <p className="text-fog">
          Solving opens <span className="text-snow">{formatWhen(round.solve_starts_at)}</span>
          {starts > now && (
            <>
              {" "}
              — in <span className="font-mono text-machine">{formatClock(starts - now)}</span>
            </>
          )}
          . Problems stay sealed until then, so nobody gets a head start.
        </p>
      ) : (
        <p className="text-fog">
          The solve date is announced once problem review finishes. Problems stay sealed until the
          round starts.
        </p>
      )}
      {session.status === "signed_out" ? (
        <div className="flex flex-wrap gap-3">
          <Link href={withNext("/signin/", solvePath(round.id))} className={primaryLinkClass}>
            Sign in to register
          </Link>
          <Link href={withNext("/signup/", roundPath(round.id))} className={secondaryLinkClass}>
            Create an account
          </Link>
        </div>
      ) : reg?.as_solver ? (
        <Notice tone="success">You&apos;re registered as a solver. Come back when the clock starts.</Notice>
      ) : (
        <div className="flex flex-wrap gap-3">
          <Link href={roundPath(round.id)} className={primaryLinkClass}>
            Register as a solver
          </Link>
        </div>
      )}
    </section>
  );
}

function FairPlayNotice({ aiAllowed }: { aiAllowed: boolean }) {
  if (aiAllowed) {
    return (
      <Notice tone="info">
        AI-allowed research round: AI tools are allowed — declare the models and tools you used in your decision log
        (required for top-10 eligibility). Final scoring is offline. The in-platform
        verdict and standings are provisional: almost every submission shows &ldquo;wrong&rdquo; here, and final
        scoring is by the published checker after the window closes. Your last submission per problem counts.
        Paste, copy and tab-switch events are recorded as process evidence.
      </Notice>
    );
  }
  return (
    <Notice tone="info">
      Fair play: solve with your own mind — no AI tools, no searching for answers. Paste, copy and tab-switch events in
      this room are recorded for the organizer. Wrong tries cost 10 penalty minutes, so think before you send.
    </Notice>
  );
}

/** Records paste/copy/tab-hidden events while the round is live, throttled per kind. */
function useFairPlayLogging(roundId: number, live: boolean, signedIn: boolean) {
  const last = useRef<Record<string, number>>({});
  useEffect(() => {
    if (!live || !signedIn) return;
    const log = (kind: string) => {
      const t = Date.now();
      if (t - (last.current[kind] ?? 0) < 10_000) return;
      last.current[kind] = t;
      void supabase()
        .rpc("log_fairplay_event", { p_round_id: roundId, p_kind: kind })
        .then(() => undefined, () => undefined);
    };
    const onPaste = () => log("paste");
    const onCopy = () => log("copy");
    const onVisibility = () => log(document.hidden ? "hidden" : "visible");
    document.addEventListener("paste", onPaste);
    document.addEventListener("copy", onCopy);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("paste", onPaste);
      document.removeEventListener("copy", onCopy);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [roundId, live, signedIn]);
}

function Problems({
  round,
  live,
  session,
  myUserId,
}: {
  round: RoundOverview;
  live: boolean;
  session: Session;
  myUserId: string | null;
}) {
  const load = useCallback(
    async () => asArray<SolveProblem>(await unwrap(supabase().rpc("get_round_problems", { p_round_id: round.id }))),
    [round.id],
  );
  const viewerKey = session.status === "signed_in" || session.status === "error" ? session.user.id : session.status;
  const { state, reload } = useLoad(`problems:${round.id}:${viewerKey}`, load);
  const [verdictState, setVerdictState] = useState<{viewer:string; map:Record<string,"accepted"|"wrong">}>({viewer:viewerKey,map:{}});
  const verdicts = verdictState.viewer===viewerKey ? verdictState.map : {};
  const [selected, setSelected] = useState<string | null>(() =>
    typeof window === "undefined" ? null : (location.hash.match(/^#problem-([A-Z])$/)?.[1] ?? null),
  );
  const select = useCallback((letter: string) => {
    setSelected(letter);
    history.replaceState(null, "", `#problem-${letter}`);
  }, []);
  useFairPlayLogging(round.id, live, session.status === "signed_in" && !!session.profile && !!round.my_registration?.as_solver && !session.profile.is_admin);

  useEffect(() => {
    const onHash = () => {
      const letter = location.hash.match(/^#problem-([A-Z])$/)?.[1];
      if (letter) setSelected(letter);
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const problems = state.status === "ready" ? state.data : [];
  const current = problems.find((p) => p.letter === selected) ?? problems[0];
  useProblemKeys(problems, current?.letter ?? "", select);

  // The submit panel is a bottom dock on mobile/tablet while the problems
  // section is on screen, so it is reachable mid-statement; it hides once
  // the reader moves on (decision log, footer) instead of covering them.
  const sectionRef = useRef<HTMLElement>(null);
  const [dockInView, setDockInView] = useState(true);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setDockInView(entry.isIntersecting),
      { rootMargin: "-8% 0px -8% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [state.status]);

  if (state.status === "loading")
    return (
      <div className="grid items-start gap-10 pt-8 xl:grid-cols-[216px_minmax(0,880px)_288px] xl:justify-center" aria-busy="true">
        <div className="hidden xl:block"><Skeleton rows={6} label="Unsealing problems…" /></div>
        <Skeleton rows={8} label="Unsealing problems…" />
        <Skeleton rows={5} label="Loading submit panel…" />
      </div>
    );
  if (state.status === "error") {
    return (
      <div className="max-w-md space-y-4 pt-6">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  if (state.data.length === 0) {
    return (
      <div className="pt-5">
        <Notice tone="info">
          No problems are in this round yet. The organizer adds the reviewed problems before solving opens.
        </Notice>
      </div>
    );
  }

  const verdictOf = (p: SolveProblem) => verdicts[p.problem_id] ?? p.my_verdict;
  const verdictMap = Object.fromEntries(state.data.map((p) => [p.problem_id, verdictOf(p)]));

  return (
    // Bottom padding reserves the collapsed mobile dock's height (plus
    // safe-area) so the end of the statement/rail is never under it.
    <section
      ref={sectionRef}
      aria-label="Problems"
      className="pb-[calc(5.5rem+env(safe-area-inset-bottom))] xl:pb-0"
    >
      <WorkspaceGrid
        nav={
          <ProblemNav problems={state.data} selected={current.letter} verdicts={verdictMap} onSelect={select} />
        }
        main={
          <>
            <ProblemTabs problems={state.data} selected={current.letter} verdicts={verdictMap} onSelect={select} />
            <div className="pt-5 xl:pt-0">
              <ProblemView key={current.problem_id} problem={current} status={verdictOf(current)} />
            </div>
          </>
        }
        rail={
          <>
            <SubmitPanel
              key={current.problem_id}
              problem={current}
              verdict={verdictOf(current)}
              live={live}
              session={session}
              round={round}
              dockInView={dockInView}
              onVerdict={(v) => setVerdictState((prev) => ({viewer:viewerKey,map:{...(prev.viewer===viewerKey?prev.map:{}),[current.problem_id]:v}}))}
            />
            <details className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-medium text-snow/85 marker:hidden hover:text-snow focus-visible:outline-2 focus-visible:outline-machine">
                Standings
                <span aria-hidden className="text-fog group-open:hidden">+</span>
                <span aria-hidden className="hidden text-fog group-open:inline">−</span>
              </summary>
              <div className="pt-3">
                <StandingsTable roundId={round.id} myUserId={myUserId} compact />
                <Link href={standingsPath(round.id)} className="mt-3 inline-block text-sm text-fog underline-offset-4 hover:text-snow hover:underline">
                  Full standings
                </Link>
              </div>
            </details>
            <RoundFacts round={round} />
          </>
        }
      />
    </section>
  );
}

function SubmitPanel({
  problem,
  verdict,
  live,
  session,
  round,
  dockInView,
  onVerdict,
}: {
  problem: SolveProblem;
  verdict: "accepted" | "wrong" | null;
  live: boolean;
  session: Session;
  round: RoundOverview;
  /** Whether the problems section is on screen (mobile dock visibility). */
  dockInView: boolean;
  onVerdict: (v: "accepted" | "wrong") => void;
}) {
  const nowMs = useNow();
  const draftKey = `thiink-answer:${round.id}:${session.status === "signed_in" ? session.user.id : "anon"}:${problem.problem_id}`;
  const [answer, setAnswer] = useState(() => { try { return localStorage.getItem(draftKey) ?? ""; } catch { return ""; } });
  useEffect(() => { try { if (answer) localStorage.setItem(draftKey, answer); else localStorage.removeItem(draftKey); } catch {} }, [answer, draftKey]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [justSent, setJustSent] = useState<"accepted" | "wrong" | null>(null);
  const [lastSent, setLastSent] = useState<{ answer: string; at: Date; verdict: "accepted" | "wrong" } | null>(null);
  // Mobile dock starts as a compact bar so reading is unobstructed;
  // expanding reveals the full panel. Desktop rail always shows it all.
  const [expanded, setExpanded] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const answerRef = useRef<HTMLInputElement>(null);
  const accepted = verdict === "accepted";
  const registered = round.my_registration?.as_solver ?? false;
  const canAnswer =
    !accepted && live && session.status === "signed_in" && !!session.profile && registered;
  // Never hide the dock from under the user's fingers: it stays while
  // expanded or while focus is inside it, even if the section scrolls away.
  const dockVisible = dockInView || expanded || focusWithin;
  const summary = accepted
    ? "✓ Accepted"
    : !live
      ? round.phase === "finished"
        ? "Answers closed"
        : round.phase === "draft"
          ? "Organizer preview"
          : "Answers open while live"
      : session.status === "signed_out"
        ? "Sign in to answer"
        : session.status === "signed_in" && !session.profile
          ? "Choose your handle to answer"
          : !registered
            ? "Register as a solver to answer"
            : verdict === "wrong"
              ? "! Tried — last submission counts"
              : `Format: ${problem.answer_format}`;

  function toggleDock() {
    if (expanded) {
      setExpanded(false);
      if (!dockInView) {
        // The dock is about to hide; return focus to the problem instead
        // of dropping it to <body>.
        requestAnimationFrame(() =>
          document.getElementById(`problem-${problem.letter}-heading`)?.focus(),
        );
      }
    } else {
      setExpanded(true);
      if (canAnswer) {
        requestAnimationFrame(() => answerRef.current?.focus({ preventScroll: true }));
      }
    }
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!answer.trim()) {
      setError("Write an answer first.");
      return;
    }
    setBusy(true);
    setError(null);
    setJustSent(null);
    try {
      const result = await unwrap(
        supabase().rpc("submit_answer", { p_problem_id: problem.problem_id, p_answer: answer.trim() }),
      );
      const v = result === "accepted" || result === "upsolve_accepted" ? "accepted" : "wrong";
      onVerdict(v);
      setJustSent(v);
      setLastSent({ answer: answer.trim(), at: new Date(), verdict: v });
      if (v === "accepted") setAnswer("");
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocusWithin(false);
      }}
      className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-xl transition-[opacity,transform,visibility] duration-200 motion-reduce:transition-none sm:inset-x-6 xl:static xl:z-auto xl:mx-0 xl:max-w-none ${
        dockVisible
          ? "visible translate-y-0 opacity-100"
          : "pointer-events-none invisible translate-y-3 opacity-0 xl:pointer-events-auto xl:visible xl:translate-y-0 xl:opacity-100"
      }`}
    >
      <section
        aria-labelledby={`submit-heading-${problem.problem_id}`}
        className="submit-dock max-h-[min(72dvh,42rem)] overflow-y-auto overscroll-contain rounded-2xl border border-white/10 bg-ink-2 p-3 shadow-[0_16px_40px_-20px_rgb(0_0_0/0.85)] contest-scroll sm:p-4 xl:max-h-none xl:overflow-visible xl:border-0 xl:bg-transparent xl:p-0 xl:shadow-none"
      >
        <div className="sticky top-0 z-10 -mt-1 flex min-h-11 items-center justify-between gap-3 bg-ink-2 py-1 xl:static xl:mt-0 xl:min-h-0 xl:bg-transparent xl:py-0">
          <h2
            id={`submit-heading-${problem.problem_id}`}
            className="shrink-0 text-sm font-medium text-snow/85"
          >
            Submit · {problem.letter}
          </h2>
          {!expanded && (
            <span className="hidden min-w-0 flex-1 truncate text-right text-[13px] text-fog min-[420px]:block xl:hidden">
              {summary}
            </span>
          )}
          <button
            type="button"
            onClick={toggleDock}
            aria-expanded={expanded}
            aria-controls={`submit-body-${problem.problem_id}`}
            aria-label={`${expanded ? "Collapse" : "Expand"} submit panel for problem ${problem.letter}`}
            className="inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-md border border-white/15 px-3.5 text-sm font-medium text-snow transition hover:border-white/35 hover:bg-white/[0.04] focus-visible:outline-2 focus-visible:outline-machine xl:hidden"
          >
            {expanded ? "Hide" : canAnswer ? "Write answer" : "Details"}
            <span aria-hidden className="text-fog">{expanded ? "↓" : "↑"}</span>
          </button>
        </div>
        <div id={`submit-body-${problem.problem_id}`} className={expanded ? "pt-3" : "hidden pt-3 xl:block"}>
          <p className="text-sm leading-6 text-fog">
            Format: <span className="text-snow">{problem.answer_format}</span>
          </p>
          {round.ai_allowed && <p className="mt-1 text-[13px] text-fog">Provisional verdict — final scoring offline.</p>}
          <div className="mt-4">
        {accepted ? (
          <div className="space-y-3">
            <Notice tone="success">✓ Accepted.</Notice>
            {lastSent && (
              <p className="text-xs text-fog">
                Submitted {lastSent.at.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })}.
              </p>
            )}
          </div>
        ) : !live ? (
          <p className="text-[13px] leading-relaxed text-fog">
            {round.phase === "finished"
              ? "Answers are closed for this round."
              : round.phase === "draft"
                ? "Organizer preview — answers are not accepted while the round is in draft."
                : "Answers open while the round is live."}
          </p>
        ) : session.status === "signed_out" ? (
          <div className="space-y-3">
            <p className="text-[13px] text-fog">Sign in and register as a solver to answer.</p>
            <Link href={withNext("/signin/", solvePath(round.id))} className={`${primaryLinkClass} w-full`}>
              Sign in
            </Link>
          </div>
        ) : session.status === "signed_in" && !session.profile ? (
          <Link href={withNext("/onboarding/", solvePath(round.id))} className={`${primaryLinkClass} w-full`}>
            Choose your handle first
          </Link>
        ) : session.status === "error" ? (
          <Notice tone="error">{session.message}</Notice>
        ) : !registered ? (
          <div className="space-y-3">
            <p className="text-[13px] text-fog">{round.solve_starts_at && nowMs >= Date.parse(round.solve_starts_at) ? "Registration is closed — problems are read-only for you." : "You're not registered as a solver in this round."}</p>
            {!(round.solve_starts_at && nowMs >= Date.parse(round.solve_starts_at)) && <Link href={roundPath(round.id)} className={`${primaryLinkClass} w-full`}>Register</Link>}
          </div>
        ) : (
          <form onSubmit={onSubmit} className="space-y-4" aria-busy={busy || undefined}>
            <div className="flex items-baseline justify-between gap-2">
              <label htmlFor={`answer-${problem.problem_id}`} className="block text-[13px] font-medium text-snow">
                Your answer
              </label>
              {/* Count is referenced by aria-describedby, not aria-live:
                  screen readers hear it on demand, not every keystroke. */}
              <span
                id={`answer-count-${problem.problem_id}`}
                className={`font-mono text-xs tabular-nums ${answer.length >= 190 ? "font-semibold text-human" : "text-fog"}`}
              >
                <span className="sr-only">Characters used: </span>
                {answer.length}/200
              </span>
            </div>
            <input
              ref={answerRef}
              id={`answer-${problem.problem_id}`}
              value={answer}
              onChange={(e) => {
                setAnswer(e.target.value);
                setError(null);
              }}
              maxLength={200}
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-describedby={`answer-hint-${problem.problem_id} answer-count-${problem.problem_id}${error ? ` answer-error-${problem.problem_id}` : ""}`}
              aria-invalid={error ? true : undefined}
              placeholder={problem.answer_format}
              // 16px minimum prevents iOS Safari focus zoom.
              className={`${inputClass} rounded-md px-3 py-2.5 font-mono text-[16px]`}
            />
            {/* Polite threshold warnings only — the message changes just
                when crossing 180 / 190 / 200, not per keystroke. */}
            <span aria-live="polite" aria-atomic="true" className="sr-only">
              {answer.length >= 200
                ? "Answer length limit reached: 200 of 200 characters."
                : answer.length >= 190
                  ? "10 or fewer characters remaining."
                  : answer.length >= 180
                    ? "20 or fewer characters remaining."
                    : ""}
            </span>
            <p id={`answer-hint-${problem.problem_id}`} className="text-xs leading-relaxed text-fog">
              Exactly in the format above, at most 200 characters. Your last submission per problem counts.
            </p>
            <PrimaryButton type="submit" busy={busy} disabled={!answer.trim()} className="rounded-md py-2.5">
              {busy ? "Checking…" : verdict === "wrong" ? "Resubmit answer" : "Submit answer"}
            </PrimaryButton>
            {lastSent && (
              <p className="border-t border-white/[0.07] pt-3 text-[13px] leading-6 text-fog">
                <span className="font-medium text-snow">Last submission</span>{" "}
                {lastSent.at.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" })} ·{" "}
                {lastSent.verdict === "accepted" ? "✓ accepted" : round.ai_allowed ? "! recorded, provisional" : "✗ wrong"}
                <span className="mt-1 block truncate font-mono text-snow/80" title={lastSent.answer}>
                  {lastSent.answer}
                </span>
              </p>
            )}
            {justSent === "wrong" &&
              (round.ai_allowed ? (
                <Notice tone="info">
                  Submission recorded. That verdict is provisional — final scoring is offline by the published
                  checker, and your last submission counts. You can revise and resubmit.
                </Notice>
              ) : (
                <Notice tone="error">Wrong answer — that try costs 10 penalty minutes. Think again; you can retry.</Notice>
              ))}
            {error && (
              <div id={`answer-error-${problem.problem_id}`}>
                <Notice tone="error">{error}</Notice>
              </div>
            )}
          </form>
        )}
          </div>
        </div>
      </section>
    </div>
  );
}

function FinishedStats({ roundId }: { roundId: number }) {
  const load = useCallback(
    async () => asArray<ProblemStat>(await unwrap(supabase().rpc("get_problem_stats", { p_round_id: roundId }))),
    [roundId],
  );
  const { state, reload } = useLoad(`stats:${roundId}`, load);
  if (state.status === "loading") return <p className="pt-8 text-sm text-fog">Loading setter credit…</p>;
  if (state.status === "error") return <div className="space-y-3 pt-8"><Notice tone="error">{state.error.message}</Notice><SecondaryButton type="button" onClick={reload}>Try again</SecondaryButton></div>;
  if (state.data.length === 0) return <p className="pt-8 text-sm text-fog">No setter-credit stats for this round yet.</p>;
  return (
    <section aria-labelledby="credit-heading" className="space-y-3 pt-8">
      <h2 id="credit-heading" className="text-xl font-semibold text-snow">
        Setter credit
      </h2>
      <ul className="divide-y divide-white/8 rounded-md border border-white/10">
        {state.data.map((s) => (
          <li key={s.problem_id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-3 text-sm">
            <span className="min-w-0 break-words text-snow">
              <span className="mr-2 font-mono text-machine">{s.letter}</span>
              {s.title}
            </span>
            <span className="text-fog">
              set by <span className="text-snow">@{s.setter_handle}</span> · {plural(s.humans_solved, "human")} solved
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
