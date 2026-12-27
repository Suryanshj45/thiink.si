"use client";

import { formatClock, formatWhen, useNow } from "@/lib/rounds";

const MARKS = [60, 30, 10, 5, 1];

function announcement(msLeft: number): string {
  if (msLeft <= 0) return "Time's up.";
  const minutesLeft = Math.ceil(msLeft / 60_000);
  const mark = [...MARKS].reverse().find((m) => minutesLeft <= m);
  if (!mark) return "";
  return mark === 60 ? "One hour left." : mark === 1 ? "One minute left." : `${mark} minutes left.`;
}

/** Countdown to a server deadline. `offsetMs` corrects the browser clock to the database clock. */
export function CheckerTimer({
  deadline,
  offsetMs,
  totalMinutes,
}: {
  deadline: string;
  offsetMs: number;
  totalMinutes: number;
}) {
  const now = useNow();
  const total = totalMinutes * 60_000;
  // The offset is only accurate to about half a round trip, so it can read a moment past the full time.
  const left = now === 0 ? null : Math.min(total, Date.parse(deadline) - (now + offsetMs));
  const share = left === null ? 1 : Math.max(0, left / total);
  const low = left !== null && left <= 10 * 60_000;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">Time left</p>
      <p
        role="timer"
        aria-label="Time left"
        className={`mt-1 font-mono text-4xl tabular-nums ${left !== null && left <= 0 ? "text-danger" : low ? "text-human" : "text-snow"}`}
      >
        {left === null ? "–:––:––" : formatClock(left)}
      </p>
      <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
        <div className={`h-full rounded-full ${low ? "bg-human" : "bg-machine"}`} style={{ width: `${share * 100}%` }} />
      </div>
      <p className="mt-3 text-xs text-fog">Ends {formatWhen(deadline)}. Timed by the server, so closing this page doesn&apos;t pause it.</p>
      <p className="sr-only" aria-live="polite">
        {left === null ? "" : announcement(left)}
      </p>
    </div>
  );
}
