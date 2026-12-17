"use client";

import { useCallback } from "react";
import { Loading, Notice, SecondaryButton } from "@/components/arena/form";
import { plural, unwrap, useLoad, type Standing } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";

/**
 * Live standings for one round, from `get_standings`: most problems solved,
 * then lowest penalty (minutes to each first accept, +10 per wrong try).
 * Only solvers who have submitted appear; the server hides the table until
 * the solve window starts.
 */
export function StandingsTable({ roundId, myUserId }: { roundId: number; myUserId: string | null }) {
  const load = useCallback(
    () => unwrap(supabase().rpc("get_standings", { p_round_id: roundId })) as Promise<Standing[]>,
    [roundId],
  );
  const { state, reload, reloading } = useLoad(`standings:${roundId}`, load);

  if (state.status === "loading") return <Loading label="Loading standings…" />;
  if (state.status === "error") {
    if (state.error.code === "round_not_started") {
      return <p className="text-fog">Standings open when the solve round starts.</p>;
    }
    return (
      <div className="space-y-4">
        <Notice tone="error">{state.error.message}</Notice>
        <SecondaryButton type="button" onClick={reload}>
          Try again
        </SecondaryButton>
      </div>
    );
  }
  if (state.data.length === 0) {
    return (
      <p className="text-fog">
        No answers yet. The first accepted answer takes the lead — it could be yours.
      </p>
    );
  }

  return (
    <div className="space-y-3">
      <div className="overflow-x-auto rounded-2xl border border-white/10">
        <table className="w-full min-w-[34rem] text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 bg-white/[0.03] font-mono text-[11px] uppercase tracking-wider text-fog">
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
                <tr key={row.user_id} className={mine ? "bg-machine/[0.08]" : undefined}>
                  <td className="px-4 py-3 font-mono text-fog">{row.rank}</td>
                  <td className="px-4 py-3">
                    <span className={mine ? "font-medium text-snow" : "text-snow"}>@{row.handle}</span>
                    {mine && <span className="ml-2 text-xs text-machine">you</span>}
                    <span className="ml-2 text-xs text-fog">
                      {row.division ? `Div. ${row.division}` : ""}
                      {row.solver_rating !== null ? ` · ${row.solver_rating}` : " · unrated"}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-snow">{row.solved}</td>
                  <td className="px-4 py-3 text-right text-fog">{row.penalty_minutes} min</td>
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
