"use client";

import { useCallback } from "react";
import { Loading, Notice, SecondaryButton, Skeleton } from "@/components/arena/form";
import { asArray, plural, unwrap, useLoad, type Standing } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";

/**
 * Live standings for one round, from `get_standings`: most problems solved,
 * then lowest penalty (minutes to each first accept, +10 per wrong try).
 * Only solvers who have submitted appear; the server hides the table until
 * the solve window starts.
 */
export function StandingsTable({ roundId, myUserId, compact = false }: { roundId: number; myUserId: string | null; compact?: boolean }) {
  const load = useCallback(
    async () => asArray<Standing>(await unwrap(supabase().rpc("get_standings", { p_round_id: roundId }))),
    [roundId],
  );
  const { state, reload, reloading } = useLoad(`standings:${roundId}`, load);

  if (state.status === "loading") return compact ? <Skeleton rows={4} label="Loading standings…" /> : <Loading label="Loading standings…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_started") {
      return <div className="space-y-3"><p className={compact ? "text-[13px] text-fog" : "text-fog"}>Standings open once the organizer opens solving.</p><SecondaryButton type="button" onClick={reload} disabled={reloading}>{reloading ? "Refreshing…" : "Refresh"}</SecondaryButton></div>;
    }
    return (
      <div className={compact ? "space-y-3" : "space-y-4"}>
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload} disabled={reloading}>
          {reloading ? "Retrying…" : "Try again"}
        </SecondaryButton>
      </div>
    );
  }
  if (state.data.length === 0) {
    return (
      <div className={compact ? "py-2" : "card mount-fade px-6 py-8 text-center"}>
        {!compact && <p aria-hidden="true" className="iota-watermark text-6xl">ιι</p>}
        <p className={compact ? "text-sm leading-6 text-fog" : "mt-3 text-fog"}>No submissions yet.</p>
        <SecondaryButton type="button" onClick={reload} disabled={reloading}>{reloading ? "Refreshing…" : "Refresh"}</SecondaryButton>
      </div>
    );
  }

  if (compact) {
    return (
      <div>
        <table className="data-table w-full text-left text-sm">
          <thead>
            <tr className="text-xs text-fog">
              <th scope="col" className="py-2 pr-2 font-medium">#</th>
              <th scope="col" className="py-2 pr-2 font-medium">Solver</th>
              <th scope="col" className="py-2 pr-2 text-right font-medium">Solved</th>
              <th scope="col" className="py-2 text-right font-medium">Penalty</th>
            </tr>
          </thead>
          <tbody>
            {state.data.slice(0, 8).map((row) => {
              const mine = myUserId !== null && row.user_id === myUserId;
              return (
                <tr key={row.user_id} className={mine ? "text-snow" : ""}>
                  <td className="py-2 pr-2 tabular-nums text-fog">{row.rank}</td>
                  <td className="max-w-0 truncate py-2 pr-2 text-snow">
                    @{row.handle}
                    {mine && <span className="ml-1.5 text-xs text-machine">you</span>}
                  </td>
                  <td className="py-2 pr-2 text-right font-medium tabular-nums text-snow">{row.solved}</td>
                  <td className="py-2 text-right tabular-nums text-fog">{row.penalty_minutes}m</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {(() => { const mine = state.data.find((r) => r.user_id === myUserId); return mine && mine.rank > 8 ? <p className="pt-2 text-xs text-snow">You: #{mine.rank} · {mine.solved} solved · {mine.penalty_minutes}m</p> : null; })()}
        <p className="pt-2 text-xs text-fog">Provisional in-platform standings. Top 8 of {state.data.length} — full table on the standings page.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="card overflow-x-auto contest-scroll">
        <table className="data-table w-full min-w-[34rem] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.03] text-xs font-semibold uppercase tracking-[0.08em] text-mist">
              <th scope="col" className="px-4 py-3 font-medium">Rank</th>
              <th scope="col" className="px-4 py-3 font-medium">Solver</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Solved</th>
              <th scope="col" className="px-4 py-3 text-right font-medium">Penalty</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/8">
            {state.data.map((row) => {
              const mine = myUserId !== null && row.user_id === myUserId;
              return (
                <tr key={row.user_id} className={`transition-colors hover:bg-white/[0.04] ${mine ? "bg-machine/[0.08]" : ""}`}>
                  <td className={`px-4 py-3 font-mono tabular-nums ${row.rank <= 3 ? "font-semibold text-human" : "text-fog"}`}>{row.rank}</td>
                  <td className="px-4 py-3">
                    <span className={mine ? "font-medium text-snow" : "text-snow"}>@{row.handle}</span>
                    {mine && <span className="ml-2 text-xs text-machine">you</span>}
                    <span className="ml-2 text-xs text-fog">
                      {row.division ? `Div. ${row.division}` : ""}
                      {row.solver_rating !== null ? ` · ${row.solver_rating}` : " · unrated"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium tabular-nums text-snow">{row.solved}</td>
                  <td className="px-4 py-3 text-right tabular-nums text-fog">{row.penalty_minutes} min</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <div className="flex flex-wrap items-center gap-3 text-sm text-fog">
        <span>
          {plural(state.data.length, "solver")} on the board. Penalty is minutes to each first accept, plus 10 per
          wrong try.
        </span>
        <SecondaryButton type="button" onClick={reload} disabled={reloading}>
          {reloading ? "Refreshing…" : "Refresh"}
        </SecondaryButton>
      </div>
    </div>
  );
}
