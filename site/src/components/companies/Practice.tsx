"use client";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CompanyQuestion } from "@/content/companies";
import { useMounted } from "@/lib/client-store";
import {
  pushGrade,
  readLocalProgress,
  removeGrade,
  subscribeProgress,
  useProgressSync,
  type Grade,
  type ProgressSyncStatus,
} from "@/lib/company-progress";

type SaveState = "idle" | "saving" | ProgressSyncStatus;

const GRADES: Grade[] = ["Nailed it", "Partial", "Missed"];

/* Per-question practice state (hints revealed, editorial opened, mock clock)
 * survives a reload or a trip to another mock turn and back. The clock is
 * stored as a wall-clock deadline while running, so background-tab timer
 * throttling cannot stretch it. Entries older than a day are dropped. */
const PRACTICE_KEY = "thiink-companies-practice-v1";
type PracticeState = {
  hints: number; showEd: boolean; leftMs: number; endsAt: number | null; savedAt: number;
};
function readPracticeState(id: string): PracticeState | null {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(PRACTICE_KEY) || "{}");
    if (!raw || typeof raw !== "object") return null;
    const s = (raw as Record<string, unknown>)[id] as Partial<PracticeState> | undefined;
    if (!s || typeof s.savedAt !== "number" || Date.now() - s.savedAt > 24 * 3600_000) return null;
    return {
      hints: typeof s.hints === "number" ? Math.max(0, Math.floor(s.hints)) : 0,
      showEd: s.showEd === true,
      leftMs: typeof s.leftMs === "number" && s.leftMs >= 0 ? s.leftMs : 0,
      endsAt: typeof s.endsAt === "number" && s.endsAt > 0 ? s.endsAt : null,
      savedAt: s.savedAt,
    };
  } catch { return null; }
}
function writePracticeState(id: string, state: Omit<PracticeState, "savedAt">) {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(PRACTICE_KEY) || "{}");
    const all: Record<string, PracticeState> =
      raw && typeof raw === "object" ? { ...(raw as Record<string, PracticeState>) } : {};
    all[id] = { ...state, savedAt: Date.now() };
    // Keep the store bounded: drop stale entries, then the oldest beyond 60.
    const fresh = Object.entries(all)
      .filter(([, s]) => s && typeof s.savedAt === "number" && Date.now() - s.savedAt <= 24 * 3600_000)
      .sort((a, b) => b[1].savedAt - a[1].savedAt)
      .slice(0, 60);
    localStorage.setItem(PRACTICE_KEY, JSON.stringify(Object.fromEntries(fresh)));
  } catch { /* practice state is a convenience; grading has its own store */ }
}

export function Practice({ q, signInNext }: { q: CompanyQuestion; signInNext?: string }) {
  const totalMs = q.minutes * 60_000;
  const mounted = useMounted();
  const [leftMs, setLeftMs] = useState(totalMs);
  const [running, setRunning] = useState(false);
  const [hints, setHints] = useState(0);
  const [showEd, setShowEd] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [notice, setNotice] = useState("");
  const endsAtRef = useRef<number | null>(null);
  const restoredRef = useRef(false);
  const statusRef = useRef<HTMLParagraphElement>(null);
  const { status: syncStatus, retry } = useProgressSync();
  // Real subscription (thiink-progress + storage events): a grade merged in
  // by sync after mount, or saved in another tab, shows up here.
  const grade = useSyncExternalStore(
    subscribeProgress,
    () => readLocalProgress()[q.id] || "",
    () => "",
  );
  const saveSeq = useRef(0);

  // Restore persisted practice state once, after hydration. localStorage
  // is an external system; syncing it into state on mount is the point.
  useEffect(() => {
    const s = readPracticeState(q.id);
    if (s) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHints(Math.min(s.hints, q.hints.length));
      setShowEd(s.showEd);
      if (s.endsAt) {
        const left = Math.max(0, s.endsAt - Date.now());
        endsAtRef.current = left > 0 ? s.endsAt : null;
        setLeftMs(left);
        setRunning(left > 0);
      } else {
        setLeftMs(Math.min(s.leftMs || totalMs, totalMs));
      }
    }
    restoredRef.current = true;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q.id]);

  const persist = useCallback((next: Partial<Omit<PracticeState, "savedAt">>) => {
    if (!restoredRef.current) return;
    writePracticeState(q.id, {
      hints, showEd, leftMs, endsAt: endsAtRef.current, ...next,
    });
  }, [q.id, hints, showEd, leftMs]);

  const expired = leftMs <= 0;
  const isRunning = running && !expired;
  // Wall-clock countdown: remaining is always derived from the deadline,
  // never decremented, so throttled/background intervals cannot drift it.
  useEffect(() => {
    if (!isRunning) return;
    const tick = () => {
      const endsAt = endsAtRef.current;
      if (!endsAt) return;
      const left = Math.max(0, endsAt - Date.now());
      setLeftMs(left);
      if (left <= 0) {
        endsAtRef.current = null;
        setRunning(false);
        writePracticeState(q.id, { hints, showEd, leftMs: 0, endsAt: null });
      }
    };
    tick();
    const timer = setInterval(tick, 250);
    const onVisible = () => { if (document.visibilityState === "visible") tick(); };
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisible);
    };
    // hints/showEd are read for the expiry persist only.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning, q.id]);

  const save = (g: Grade) => {
    const seq = ++saveSeq.current;
    setNotice("");
    setSaveState("saving");
    pushGrade(q.id, g).then((status) => {
      if (saveSeq.current === seq) setSaveState(status);
    });
  };
  const undo = () => {
    const seq = ++saveSeq.current;
    setSaveState("saving");
    removeGrade(q.id).then((status) => {
      if (saveSeq.current !== seq) return;
      setSaveState(status);
      setNotice("Grade removed.");
      // The undo button unmounts with the grade; land focus on the status
      // line instead of dropping it to <body>.
      requestAnimationFrame(() => statusRef.current?.focus({ preventScroll: true }));
    });
  };

  const started = leftMs < totalMs;
  const leftSec = Math.ceil(leftMs / 1000);
  const mm = String(Math.floor(leftSec / 60)).padStart(2, "0");
  const ss = String(leftSec % 60).padStart(2, "0");
  const toggleTimer = () => {
    if (expired) {
      // Restart from a full clock instead of "starting" a dead timer.
      endsAtRef.current = Date.now() + totalMs;
      setLeftMs(totalMs);
      setRunning(true);
      persist({ leftMs: totalMs, endsAt: endsAtRef.current });
    } else if (isRunning) {
      const left = Math.max(0, (endsAtRef.current ?? Date.now()) - Date.now());
      endsAtRef.current = null;
      setLeftMs(left);
      setRunning(false);
      persist({ leftMs: left, endsAt: null });
    } else {
      endsAtRef.current = Date.now() + leftMs;
      setRunning(true);
      persist({ endsAt: endsAtRef.current });
    }
  };
  const resetTimer = () => {
    endsAtRef.current = null;
    setRunning(false);
    setLeftMs(totalMs);
    persist({ leftMs: totalMs, endsAt: null });
  };
  const timerLabel = isRunning ? "Pause" : expired ? "Restart mock" : started ? "Resume" : "Start mock";

  const displayStatus: SaveState = saveState !== "idle" ? saveState : (syncStatus ?? "idle");
  const next = signInNext ?? `/companies/question/${q.id}/`;
  const signInLink = (
    <Link className="text-machine underline underline-offset-4"
      href={`/signin/?next=${encodeURIComponent(next)}`}>Sign in</Link>
  );
  const statusText = (() => {
    if (notice && displayStatus !== "saving") return <>{notice} </>;
    return null;
  })();
  const statusMessage = (() => {
    switch (displayStatus) {
      case "saving": return <>saving…</>;
      case "account": return <>saved to your account</>;
      case "device": return <>saved on this device — {signInLink} to sync</>;
      case "failed": return <>saved on this device — account sync didn&apos;t finish, it will retry</>;
      case "auth-error": return <>saved on this device — your session couldn&apos;t be verified, {signInLink} again to sync</>;
      case "unsaved": return <>couldn&apos;t save on this device (storage full or blocked) — {signInLink} to keep grades on your account</>;
      default: return syncStatus === null && mounted && grade ? <>checking sync…</> : null;
    }
  })();

  const gradeButtons = (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Self-grade">
      <span className="text-sm text-mist">Self-grade:</span>
      {GRADES.map((g) => (
        <button key={g} type="button" aria-pressed={grade === g}
          className={`btn min-h-11 px-4 text-sm ${grade === g ? "btn-primary" : "btn-secondary"}`}
          onClick={() => save(g)}>{g}</button>
      ))}
      {grade && (
        <button type="button" className="btn btn-ghost min-h-11 px-3 text-sm underline-offset-4 hover:underline"
          onClick={undo}>Undo grade</button>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="card flex flex-wrap items-center gap-4 p-5 sm:p-6" aria-label="Practice timer">
        <span className="timer-ring" role="timer" aria-label={`${mm} minutes ${ss} seconds remaining`}>
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="38" className="timer-track" />
            <circle cx="42" cy="42" r="38" className="timer-progress" strokeDasharray={2 * Math.PI * 38} strokeDashoffset={2 * Math.PI * 38 * (1 - leftMs / totalMs)} />
          </svg>
          <span className="font-serif text-[1.65rem] tabular-nums text-snow" aria-live="off">{mm}:{ss}</span>
        </span>
        <span className="text-sm text-faint">
          mock clock · {q.minutes} min suggested
          {isRunning ? " · running" : expired ? " · time's up" : started ? " · paused" : ""}
        </span>
        {expired && started && <span role="status" className="sr-only">Time&apos;s up — the mock clock has finished.</span>}
        <span className="ml-auto flex gap-2">
          <button type="button" className="btn btn-primary min-h-11 px-4 text-sm" onClick={toggleTimer}>{timerLabel}</button>
          <button type="button" className="btn btn-secondary min-h-11 px-4 text-sm" onClick={resetTimer}>Reset</button>
        </span>
      </div>
      <section aria-label="Hints" className="space-y-3">
        {q.hints.slice(0, hints).map((h, i) => (
          <p key={i} className="notice-in border-l-2 border-human/60 py-1 pl-5 leading-7 text-fog">
            <strong className="font-serif text-lg italic text-human">Hint {i + 1}.</strong> {h}
          </p>
        ))}
        <span className="hint-ladder" aria-hidden="true">
          {q.hints.map((_, i) => <span key={i} className={i < hints ? "hint-rung hint-rung-on" : "hint-rung"} />)}
        </span>
        {hints < q.hints.length && (
          <button type="button" className="btn btn-secondary min-h-11 px-4 text-sm"
            onClick={() => { const n = hints + 1; setHints(n); persist({ hints: n }); }}>
            Reveal hint {hints + 1} of {q.hints.length}
          </button>
        )}
      </section>
      <section aria-label="Editorial">
        {!showEd ? (
          <div className="space-y-4">
            <button type="button" className="btn btn-secondary min-h-11 px-4 text-sm"
              onClick={() => { setShowEd(true); persist({ showEd: true }); }}>
              Open editorial — only after you have an answer
            </button>
            {/* A returning user's grade is visible (and changeable/undoable)
                without reopening the editorial. Neutral until hydrated so
                the server snapshot never claims "no grade". */}
            {!mounted ? (
              <p className="text-sm text-faint" aria-hidden="true">Loading your grade…</p>
            ) : grade ? (
              <div className="card space-y-3 p-5">
                <p className="text-sm text-fog">Your grade: <strong className="text-snow">{grade}</strong></p>
                {gradeButtons}
              </div>
            ) : null}
          </div>
        ) : (
          <div className="card notice-in space-y-4 p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-snow">Editorial</h2>
            <p className="text-[1.0625rem] leading-8 text-fog">{q.editorial}</p>
            <h3 className="font-semibold text-snow">Follow-ups an interviewer would ask</h3>
            <ul className="list-disc space-y-1 pl-5 text-fog">{q.followups.map((f) => <li key={f}>{f}</li>)}</ul>
            <div className="pt-2">{gradeButtons}</div>
          </div>
        )}
        {(statusText || statusMessage) && (
          <p ref={statusRef} tabIndex={-1} role="status"
            className="mt-3 text-sm text-faint outline-none">
            {statusText}{statusMessage}
            {(displayStatus === "failed" || displayStatus === "auth-error") && (
              <>{" "}<button type="button" onClick={() => { setSaveState("idle"); void retry(); }}
                className="min-h-11 px-1 text-machine underline underline-offset-4">Retry sync</button></>
            )}
          </p>
        )}
      </section>
    </div>
  );
}
