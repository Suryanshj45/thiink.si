"use client";

import { useCallback, useState, type FormEvent } from "react";
import { Field, Notice, PrimaryButton, inputClass } from "@/components/arena/form";
import { errorMessage, unwrap, useLoad } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";

type Log = {
  tools: string;
  approach: string;
  verification: string;
  failures: string;
  hardest: string;
  feedback: string;
  updated_at: string;
};

const EMPTY: Log = { tools: "", approach: "", verification: "", failures: "", hardest: "", feedback: "", updated_at: "" };

const FIELDS: Array<{ key: keyof Omit<Log, "updated_at">; label: string; hint: string; rows: number; required?: boolean }> = [
  { key: "tools", label: "Models and tools you used", hint: "Names are enough — e.g. “Claude, ChatGPT, Python scripts”. Required.", rows: 2, required: true },
  { key: "approach", label: "Approach, per task", hint: "How you formulated each task and where your own judgment changed the AI's output. At least 40 characters.", rows: 6, required: true },
  { key: "verification", label: "How you verified", hint: "Independent checks, counterexamples you tried, failure modes you probed. At least 40 characters.", rows: 5, required: true },
  { key: "failures", label: "What failed, and your next hour", hint: "Dead ends are evidence of judgment. What would you do with one more hour?", rows: 4 },
  { key: "hardest", label: "Hardest task, and why", hint: "One or two sentences.", rows: 2 },
  { key: "feedback", label: "Format feedback", hint: "What should Round 2 keep, drop or change?", rows: 3 },
];

/**
 * Decision log: 1,000 points, required for top-10 eligibility in AI-allowed
 * rounds. Editable during solving and for 24h after the window closes.
 */
export function DecisionLogForm({ roundId, editable }: { roundId: number; editable: boolean }) {
  const load = useCallback(
    () => unwrap(supabase().rpc("get_my_decision_log", { p_round_id: roundId })) as unknown as Promise<Log | null>,
    [roundId],
  );
  const { state } = useLoad(`decision-log:${roundId}`, load);
  const [draft, setDraft] = useState<Log | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [savedAt, setSavedAt] = useState<string | null>(null);

  const log = draft ?? (state.status === "ready" && state.data ? state.data : EMPTY);
  const hasSaved = state.status === "ready" && !!state.data;

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const saved = (await unwrap(
        supabase().rpc("upsert_decision_log", {
          p_round_id: roundId,
          p_tools: log.tools,
          p_approach: log.approach,
          p_verification: log.verification,
          p_failures: log.failures,
          p_hardest: log.hardest,
          p_feedback: log.feedback,
        }),
      )) as unknown as Log;
      setDraft(saved);
      setSavedAt(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
    } catch (err) {
      const msg = errorMessage(err);
      setError(
        msg.includes("decision_log_incomplete")
          ? "Tools, approach and verification are required (approach and verification at least 40 characters each)."
          : msg.includes("decision_log_closed")
            ? "The decision log closed 24 hours after the solve window."
            : msg.includes("not_registered")
              ? "Register as a solver in this round before saving a decision log."
              : msg,
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <section aria-labelledby="decision-log-heading" className="border-t border-white/10 pt-10">
      <div className="max-w-[880px]">
        <h2 id="decision-log-heading" className="text-2xl font-semibold tracking-tight text-snow">
          Decision log <span className="text-base font-normal text-fog">· 1,000 points · required for top-10 eligibility</span>
        </h2>
        <p className="mt-3 leading-relaxed text-fog">
          We score judgment, not just the artefact: problem formulation, AI-use transparency, verification and
          failure analysis — 250 points each. An honest, specific log can outscore a boilerplate one attached to a
          higher task score. Editable during solving and for 24 hours after the window closes.
        </p>
        {state.status === "loading" ? (
          <p className="mt-6 text-sm text-fog">Loading your decision log…</p>
        ) : state.status === "error" ? (
          <div className="mt-6">
            <Notice tone="info">
              The decision-log form opens once the platform update is applied. Keep your notes — you will be able to
              paste them here during the solve window.
            </Notice>
          </div>
        ) : !editable && !hasSaved ? (
          <p className="mt-6 text-sm text-fog">The form opens when solving starts. Start your notes now; specificity is the signal.</p>
        ) : (
          <form onSubmit={onSubmit} className="mt-8 space-y-6" aria-busy={busy || undefined}>
            {FIELDS.map((f) => (
              <Field key={f.key} id={`log-${f.key}`} label={f.label} hint={f.hint}>
                <textarea
                  id={`log-${f.key}`}
                  rows={f.rows}
                  required={f.required}
                  disabled={!editable || busy}
                  value={log[f.key]}
                  onChange={(e) => setDraft({ ...log, [f.key]: e.target.value })}
                  className={`${inputClass} resize-y`}
                />
              </Field>
            ))}
            {error && <Notice tone="error">{error}</Notice>}
            {editable ? (
              <div className="flex flex-wrap items-center gap-4">
                <PrimaryButton type="submit" busy={busy} className="sm:w-auto">
                  {busy ? "Saving…" : hasSaved || savedAt ? "Update decision log" : "Save decision log"}
                </PrimaryButton>
                {savedAt && <p className="text-sm text-emerald-300">Saved at {savedAt}. You can keep editing until the deadline.</p>}
                {!savedAt && hasSaved && log.updated_at && (
                  <p className="text-sm text-fog">Last saved {new Date(log.updated_at).toLocaleString()}.</p>
                )}
              </div>
            ) : (
              <Notice tone="info">Your saved decision log is shown above. Editing has closed.</Notice>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
