import { plural } from "@/lib/rounds";
import type { RoundZeroSummary } from "./types";

const DECISIONS: Record<RoundZeroSummary["decision"], { label: string; tone: string; detail: string }> = {
  go: {
    label: "Go",
    tone: "border-machine/50 text-machine",
    detail: "5 or more validated survivors from 3 or more different setters.",
  },
  rerun: {
    label: "Rerun once",
    tone: "border-human/50 text-human",
    detail: "3 or more validated survivors, but not yet 5 from 3 different setters.",
  },
  kill: {
    label: "Kill",
    tone: "border-rose-400/40 text-rose-200",
    detail: "2 or fewer validated survivors.",
  },
};

/** The counts and call from `round_zero_summary`, as in round-zero/5-decision.md. */
export function RoundZeroSummaryPanel({ summary }: { summary: RoundZeroSummary }) {
  const call = DECISIONS[summary.decision];
  const rows: [string, number, boolean?][] = [
    ["Problems submitted", summary.submitted],
    ["Invalid", summary.invalid],
    ["Not through the gauntlet yet", summary.untested],
    ["Survivors (every model failed every try)", summary.survivors],
    ["Near misses (exactly 1 correct try)", summary.near_misses],
    ["Dropped (2 or more correct tries)", summary.dropped],
    ["Validated survivors", summary.validated, true],
    ["Different setters behind them", summary.validated_setters, true],
    ["Checks still open", summary.open_checks],
  ];
  const pending = [
    summary.untested > 0 && `${plural(summary.untested, "problem")} still ${summary.untested === 1 ? "needs" : "need"} the gauntlet`,
    summary.open_checks > 0 && `${plural(summary.open_checks, "check")} ${summary.open_checks === 1 ? "is" : "are"} still open`,
  ].filter(Boolean);

  return (
    <div>
      <dl className="divide-y divide-white/8 text-sm">
        {rows.map(([label, value, strong]) => (
          <div key={label} className="flex items-baseline justify-between gap-4 py-2">
            <dt className={strong ? "text-snow" : "text-fog"}>{label}</dt>
            <dd className={`font-mono tabular-nums ${strong ? "text-snow" : "text-fog"}`}>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
        <p className="flex flex-wrap items-center gap-3 text-sm text-snow">
          Call so far
          <span className={`rounded-full border px-2.5 py-0.5 text-xs ${call.tone}`}>{call.label}</span>
        </p>
        <p className="mt-2 text-sm text-fog">{call.detail}</p>
        {pending.length > 0 && <p className="mt-2 text-sm text-human">Not final: {pending.join(", and ")}.</p>}
      </div>
    </div>
  );
}
