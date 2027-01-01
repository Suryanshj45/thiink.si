"use client";

import { useState } from "react";
import { errorMessage, PHASE_LABELS, unwrap, type Phase, type RoundKind } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { Notice, SecondaryButton } from "../form";

export type PhaseStep = { id: Phase; label: string; detail: string };

const step = (id: Phase, detail: string): PhaseStep => ({ id, label: PHASE_LABELS[id], detail });

const DRAFT = step("draft", "Hidden from everyone but organizers.");
const SETTING = step("setting", "Listed publicly. People register, and setters submit until setting closes.");
const GAUNTLET = step("gauntlet", "Submissions are closed while organizers review the problems.");
const FINISHED = step("finished", "Results are final.");

const STEPS: Record<RoundKind, PhaseStep[]> = {
  round_zero: [DRAFT, SETTING, GAUNTLET, step("checking", "Each checker gets a timed attempt at their assigned problems."), FINISHED],
  rated: [DRAFT, SETTING, GAUNTLET, step("solving", "Released problems open to solvers during the solve window."), FINISHED],
};

/** The round's phase track. Any phase can be picked, in any order, after a confirm. */
export function PhaseControl({
  roundId,
  kind,
  phase,
  warnings = {},
  onMoved,
}: {
  roundId: number;
  kind: RoundKind;
  phase: Phase;
  /** Extra caution shown in the confirm for a target phase. */
  warnings?: Partial<Record<Phase, string>>;
  onMoved: (step: PhaseStep) => void;
}) {
  const [target, setTarget] = useState<PhaseStep | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const steps = STEPS[kind];
  const current = steps.find((s) => s.id === phase);

  async function move() {
    if (!target) return;
    setBusy(true);
    setError(null);
    try {
      await unwrap(supabase().rpc("admin_set_phase", { p_round_id: roundId, p_phase: target.id }));
      setTarget(null);
      onMoved(target);
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <ol className="grid gap-2 sm:grid-cols-5">
        {steps.map((s, i) => {
          const isCurrent = s.id === phase;
          const picked = target?.id === s.id;
          return (
            <li key={s.id}>
              <button
                type="button"
                aria-current={isCurrent ? "step" : undefined}
                aria-pressed={isCurrent ? undefined : picked}
                disabled={isCurrent || busy}
                onClick={() => {
                  setTarget(s);
                  setError(null);
                }}
                className={`h-full w-full rounded-xl border px-3 py-2.5 text-left text-sm transition disabled:cursor-default ${
                  isCurrent
                    ? "border-snow/60 bg-white/[0.07] text-snow"
                    : picked
                      ? "border-human/60 text-snow"
                      : "border-white/10 text-fog hover:border-white/30 hover:text-snow"
                }`}
              >
                <span className="block font-mono text-xs text-mist">{i + 1}</span>
                {s.label}
                {isCurrent && <span className="sr-only"> (current phase)</span>}
              </button>
            </li>
          );
        })}
      </ol>
      {current && (
        <p className="mt-4 text-sm text-fog">
          Now in <span className="text-snow">{current.label}</span>. {current.detail}
        </p>
      )}

      {target && (
        <div className="mt-4 space-y-3 rounded-2xl border border-human/30 bg-human/[0.06] p-4">
          <p className="text-sm text-snow">
            Move the round to {target.label}? {target.detail} Everyone sees the change right away.
          </p>
          {warnings[target.id] && <p className="text-sm text-human">{warnings[target.id]}</p>}
          <div className="flex flex-wrap gap-3">
            <SecondaryButton type="button" onClick={move} disabled={busy}>
              {busy ? "Moving…" : `Move to ${target.label}`}
            </SecondaryButton>
            <SecondaryButton type="button" onClick={() => setTarget(null)} disabled={busy}>
              Cancel
            </SecondaryButton>
          </div>
        </div>
      )}
      {error && (
        <div className="mt-4">
          <Notice tone="error">{error}</Notice>
        </div>
      )}
    </div>
  );
}
