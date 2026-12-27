"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/content/site";
import { useNow, useStoredString } from "@/lib/client-store";
import {
  type DailyHistory,
  formatCountdown,
  localDayNumber,
  parseHistory,
  PUZZLE_COUNT,
  puzzleForDay,
  secondsUntilLocalMidnight,
  summarize,
} from "@/lib/daily";

const HISTORY_KEY = "thiink:daily:v1";
const LETTERS = ["A", "B", "C", "D"];

export function DailyPuzzle() {
  const now = useNow();
  const [raw, setRaw] = useStoredString(HISTORY_KEY);
  const history = useMemo(() => parseHistory(raw), [raw]);

  if (now === null) return <PuzzleSkeleton />;
  return <PuzzleCard now={now} history={history} onSave={(next) => setRaw(JSON.stringify(next))} />;
}

function PuzzleCard({
  now,
  history,
  onSave,
}: {
  now: number;
  history: DailyHistory;
  onSave: (next: DailyHistory) => void;
}) {
  const day = localDayNumber(now);
  const puzzle = puzzleForDay(day);
  const result = history[day];
  const stats = summarize(history, day);
  const number = Math.max(1, day + 1);
  const questionRef = useRef<HTMLParagraphElement>(null);
  const startedAt = useRef<number | null>(null);
  const [shareState, setShareState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    startedAt.current = null;
    const el = questionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          startedAt.current = performance.now();
          io.disconnect();
        }
      },
      { threshold: 0.9 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [day]);

  function choose(choice: number, at: number) {
    if (result) return;
    const ms = Math.max(0, at - (startedAt.current ?? at));
    onSave({ ...history, [day]: { choice, correct: choice === puzzle.answer, ms } });
  }

  async function share() {
    if (!result) return;
    const seconds = Math.max(1, Math.round(result.ms / 1000));
    const text = [
      `thiink.si daily #${number}`,
      result.correct ? `🧠 Out-thiinked the AI in ${seconds}s` : "🤖 The machine won today",
      stats.streak > 0 ? `🔥 ${stats.streak}-day streak` : null,
      `${site.displayUrl}/#daily`,
    ]
      .filter(Boolean)
      .join("\n");

    if (navigator.share && window.matchMedia("(pointer: coarse)").matches) {
      try {
        await navigator.share({ text });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
      }
    }
    try {
      await navigator.clipboard.writeText(text);
      setShareState("copied");
    } catch {
      setShareState("failed");
    }
    setTimeout(() => setShareState("idle"), 2200);
  }

  return (
    <div className="relative overflow-hidden card bg-ink-2 p-6 sm:p-10">
      <div className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-machine/[0.06] blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-human/[0.06] blur-3xl" />

      <div className="relative flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-fog">
        <span className="rounded-full border border-white/12 px-3 py-1 text-snow">Daily #{number}</span>
        <span>
          Next in rotation in <span className="tabular-nums text-snow">{formatCountdown(secondsUntilLocalMidnight(now))}</span>
        </span>
      </div>

      <p className="relative mt-3 text-sm text-fog">
        One puzzle a day from a rotating set of {PUZZLE_COUNT} — the set repeats every {PUZZLE_COUNT} days.
      </p>

      <p ref={questionRef} className="relative mt-8 font-serif text-3xl leading-snug text-balance sm:text-4xl">
        {puzzle.question}
      </p>

      <div className="relative mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2" role="group" aria-label="Answer options">
        {puzzle.options.map((option, i) => {
          const isAnswer = i === puzzle.answer;
          const isPick = result?.choice === i;
          let tone = "border-white/12 hover:border-white/35 hover:bg-white/[0.04]";
          if (result) {
            if (isAnswer) tone = "border-success/70 bg-success/10";
            else if (isPick) tone = "border-danger/70 bg-danger/10";
            else tone = "border-white/8 opacity-45";
          }
          return (
            <button
              key={option}
              type="button"
              onClick={(e) => choose(i, e.timeStamp)}
              aria-disabled={Boolean(result) || undefined}
              aria-pressed={isPick}
              className={`flex items-center gap-4 rounded-2xl border px-5 py-4 text-left text-lg transition ${result ? "cursor-default" : ""} ${tone}`}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/15 font-mono text-xs text-fog">
                {LETTERS[i]}
              </span>
              <span>{option}</span>
              {result && isAnswer && <span className="ml-auto text-success">✓</span>}
              {result && isPick && !isAnswer && <span className="ml-auto text-danger">✗</span>}
            </button>
          );
        })}
      </div>

      <div aria-live="polite">
        {result && (
          <div className="relative mt-8 space-y-5 border-t border-white/8 pt-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="font-serif text-3xl">
                {result.correct ? (
                  <>
                    You <span className="italic text-human">out-thiinked</span> it.
                  </>
                ) : (
                  "The trap got you today."
                )}
              </p>
              <span className="font-mono text-xs text-fog">
                {result.correct ? "Solved" : "Answered"} in {Math.max(1, Math.round(result.ms / 1000))}s
              </span>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-human/25 bg-human/[0.05] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-human">The trap</p>
                <p className="mt-2 leading-relaxed text-snow/90">{puzzle.trap}</p>
              </div>
              <div className="rounded-2xl border border-machine/25 bg-machine/[0.05] p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.08em] text-machine">The machine&apos;s take</p>
                <p className="mt-2 leading-relaxed text-snow/90">{puzzle.machine}</p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="relative mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-white/8 pt-6">
        <dl className="flex gap-8">
          {[
            ["Played", stats.played],
            ["Win %", stats.winRate],
            ["Streak", stats.streak],
            ["Best", stats.best],
          ].map(([label, value]) => (
            <div key={label}>
              <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">{label}</dt>
              <dd className="mt-1 text-2xl tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
        <button
          type="button"
          onClick={share}
          disabled={!result}
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium transition hover:border-white/35 hover:bg-white/[0.05] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {shareState === "copied" ? "Copied ✓" : shareState === "failed" ? "Couldn't copy" : "Share result"}
        </button>
      </div>
    </div>
  );
}

function PuzzleSkeleton() {
  return (
    <div className="card bg-ink-2 p-6 sm:p-10" aria-busy="true">
      <div className="h-6 w-28 animate-pulse rounded-full bg-white/8" />
      <div className="mt-8 h-10 w-full animate-pulse rounded-xl bg-white/6" />
      <div className="mt-3 h-10 w-2/3 animate-pulse rounded-xl bg-white/6" />
      <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {Array.from({ length: 4 }, (_, i) => (
          <div key={i} className="h-16 animate-pulse rounded-2xl bg-white/5" />
        ))}
      </div>
    </div>
  );
}
