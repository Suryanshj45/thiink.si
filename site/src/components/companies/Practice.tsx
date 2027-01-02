"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type { CompanyQuestion } from "@/content/companies";
import {
  pushGrade,
  readLocalProgress,
  subscribeProgress,
  syncProgress,
  type Grade,
  type ProgressSyncStatus,
} from "@/lib/company-progress";

type SaveState = "idle" | "saving" | ProgressSyncStatus;

const SAVE_MESSAGE: Record<Exclude<SaveState, "idle">, string> = {
  saving: "saving…",
  account: "saved to your account",
  device: "saved on this device — sign in to sync",
  failed: "saved on this device — account sync didn't finish, it will retry",
};

export function Practice({ q }: { q: CompanyQuestion }) {
  const total = q.minutes * 60;
  const [left, setLeft] = useState(total);
  const [running, setRunning] = useState(false);
  const [hints, setHints] = useState(0);
  const [showEd, setShowEd] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");
  // Real subscription (thiink-progress + storage events): a grade merged in
  // by syncProgress after mount, or saved in another tab, shows up here.
  const grade = useSyncExternalStore(
    subscribeProgress,
    () => readLocalProgress()[q.id] || "",
    () => "",
  );
  const saveSeq = useRef(0);

  const expired = left === 0;
  const isRunning = running && !expired;
  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => setLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  useEffect(() => {
    let live = true;
    syncProgress().then((r) => {
      // Only claim account saving when sync actually confirmed; never
      // overwrite a fresher save attempt's state.
      if (live && saveSeq.current === 0) setSaveState(r.status);
    });
    return () => { live = false; };
  }, []);

  const save = (g: string) => {
    const seq = ++saveSeq.current;
    setSaveState("saving");
    pushGrade(q.id, g as Grade).then((status) => {
      if (saveSeq.current === seq) setSaveState(status);
    });
  };

  const started = left < total;
  const mm = String(Math.floor(left / 60)).padStart(2, "0");
  const ss = String(left % 60).padStart(2, "0");
  const toggleTimer = () => {
    if (expired) {
      // Restart from a full clock instead of "starting" a dead timer.
      setLeft(total);
      setRunning(true);
    } else {
      setRunning((r) => !r);
    }
  };
  const timerLabel = isRunning ? "Pause" : expired ? "Restart mock" : started ? "Resume" : "Start mock";

  return (
    <div className="space-y-6">
      <div className="card flex flex-wrap items-center gap-4 p-5 sm:p-6" aria-label="Practice timer">
        <span className="timer-ring" role="timer" aria-label={`${mm} minutes ${ss} seconds remaining`}>
          <svg viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="38" className="timer-track" />
            <circle cx="42" cy="42" r="38" className="timer-progress" strokeDasharray={2 * Math.PI * 38} strokeDashoffset={2 * Math.PI * 38 * (1 - left / total)} />
          </svg>
          <span className="font-serif text-[1.65rem] tabular-nums text-snow" aria-live="off">{mm}:{ss}</span>
        </span>
        <span className="text-sm text-faint">
          mock clock · {q.minutes} min suggested
          {isRunning ? " · running" : expired ? " · time's up" : started ? " · paused" : ""}
        </span>
        {expired && <span role="status" className="sr-only">Time&apos;s up — the mock clock has finished.</span>}
        <span className="ml-auto flex gap-2">
          <button type="button" className="btn btn-primary min-h-11 px-4 text-sm" onClick={toggleTimer}>{timerLabel}</button>
          <button type="button" className="btn btn-secondary min-h-11 px-4 text-sm" onClick={() => { setRunning(false); setLeft(total); }}>Reset</button>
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
          <button type="button" className="btn btn-secondary min-h-11 px-4 text-sm" onClick={() => setHints((h) => h + 1)}>
            Reveal hint {hints + 1} of {q.hints.length}
          </button>
        )}
      </section>
      <section aria-label="Editorial">
        {!showEd ? (
          <button type="button" className="btn btn-secondary min-h-11 px-4 text-sm" onClick={() => setShowEd(true)}>
            Open editorial — only after you have an answer
          </button>
        ) : (
          <div className="card notice-in space-y-4 p-6 sm:p-8">
            <h2 className="font-serif text-3xl text-snow">Editorial</h2>
            <p className="text-[1.0625rem] leading-8 text-fog">{q.editorial}</p>
            <h3 className="font-semibold text-snow">Follow-ups an interviewer would ask</h3>
            <ul className="list-disc space-y-1 pl-5 text-fog">{q.followups.map((f) => <li key={f}>{f}</li>)}</ul>
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <span className="text-sm text-mist">Self-grade:</span>
              {["Nailed it", "Partial", "Missed"].map((g) => (
                <button key={g} type="button" aria-pressed={grade === g}
                  className={`btn min-h-11 px-4 text-sm ${grade === g ? "btn-primary" : "btn-secondary"}`}
                  onClick={() => save(g)}>{g}</button>
              ))}
              {grade && saveState !== "idle" && (
                <span className="text-sm text-faint" role="status">{SAVE_MESSAGE[saveState]}</span>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
