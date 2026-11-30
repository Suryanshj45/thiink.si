"use client";

import { useId, useState, type FormEvent } from "react";
import { errorMessage, unwrap } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { inputClass, Notice, SecondaryButton } from "../form";
import type { GauntletAttempt, GauntletModel } from "./types";

const MAX_TRIES = 10;
/** Tries each model gets at each problem (round-zero/3-model-gauntlet.md). */
export const TRIES_PER_MODEL = 3;

export const OUTCOME_LABELS: Record<string, string> = {
  pending: "Not run",
  survivor: "Survivor",
  near_miss: "Near miss",
  dropped: "Dropped",
};

type Cell = { model: GauntletModel; tryNumber: number };

const sameCell = (a: Cell | null, b: Cell) => a?.model.model === b.model.model && a.tryNumber === b.tryNumber;

export function setupLabel(m: GauntletModel) {
  return [m.mode, m.tools_on ? "tools on" : "tools off"].filter(Boolean).join(" · ");
}

/** One problem's model × try grid. Pick a cell to log, change or clear that try. */
export function GauntletLogger({
  problemId,
  attempts,
  models,
  onChanged,
}: {
  problemId: string;
  attempts: GauntletAttempt[];
  models: GauntletModel[];
  onChanged: () => void;
}) {
  const [editing, setEditing] = useState<Cell | null>(null);
  const [extraTries, setExtraTries] = useState(0);
  const [status, setStatus] = useState("");
  const tryCount = Math.min(MAX_TRIES, Math.max(TRIES_PER_MODEL, ...attempts.map((a) => a.try_number)) + extraTries);
  const tries = Array.from({ length: tryCount }, (_, i) => i + 1);
  const find = (model: string, t: number) => attempts.find((a) => a.model === model && a.try_number === t);

  function nextEmpty(after: Cell): Cell | null {
    const cells = models.flatMap((model) => tries.map((tryNumber) => ({ model, tryNumber })));
    const at = cells.findIndex((c) => sameCell(after, c));
    return cells.slice(at + 1).find((c) => !find(c.model.model, c.tryNumber)) ?? null;
  }

  if (models.length === 0) {
    return <p className="text-sm text-fog">Add the models you&apos;re running above, then log each try here.</p>;
  }

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-max text-left text-sm">
          <caption className="sr-only">Model tries for this problem. Pick a cell to log it.</caption>
          <thead>
            <tr className="text-fog">
              <th scope="col" className="py-2 pr-4 font-normal">
                Model
              </th>
              {tries.map((t) => (
                <th key={t} scope="col" className="px-1 py-2 font-normal">
                  Try {t}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {models.map((m) => (
              <tr key={m.model} className="border-t border-white/8">
                <th scope="row" className="py-2 pr-4 font-normal text-snow">
                  {m.model}
                  <span className="block text-xs text-fog">{setupLabel(m)}</span>
                </th>
                {tries.map((t) => {
                  const a = find(m.model, t);
                  const cell = { model: m, tryNumber: t };
                  const open = sameCell(editing, cell);
                  const result = a ? (a.is_correct ? "Correct" : "Wrong") : "Log";
                  return (
                    <td key={t} className="px-1 py-1.5">
                      <button
                        type="button"
                        aria-label={`${m.model}, try ${t}: ${a ? result.toLowerCase() : "not logged"}`}
                        aria-expanded={open}
                        onClick={() => setEditing(open ? null : cell)}
                        className={`min-w-20 rounded-lg border px-2.5 py-1.5 text-left transition ${
                          open ? "border-snow/70 bg-white/[0.08]" : "border-white/10 hover:border-white/35"
                        } ${a ? (a.is_correct ? "text-rose-300" : "text-snow") : "text-white/35"}`}
                      >
                        {result}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {tryCount < MAX_TRIES && (
        <button
          type="button"
          onClick={() => setExtraTries((n) => n + 1)}
          className="mt-2 text-sm text-fog underline-offset-4 hover:text-snow hover:underline"
        >
          Add try {tryCount + 1}
        </button>
      )}

      {editing && (
        <TryEditor
          key={`${editing.model.model}:${editing.tryNumber}`}
          problemId={problemId}
          cell={editing}
          attempt={find(editing.model.model, editing.tryNumber)}
          onCancel={() => setEditing(null)}
          onSaved={(outcome, verb) => {
            setStatus(`${editing.model.model} try ${editing.tryNumber} ${verb}. Outcome: ${OUTCOME_LABELS[outcome] ?? outcome}.`);
            setEditing(verb === "cleared" ? null : nextEmpty(editing));
            onChanged();
          }}
        />
      )}
      <p role="status" className={status ? "mt-3 text-sm text-fog" : "sr-only"}>
        {status}
      </p>
    </div>
  );
}

function TryEditor({
  problemId,
  cell,
  attempt,
  onSaved,
  onCancel,
}: {
  problemId: string;
  cell: Cell;
  attempt: GauntletAttempt | undefined;
  onSaved: (outcome: string, verb: string) => void;
  onCancel: () => void;
}) {
  const id = useId();
  const [answer, setAnswer] = useState(attempt?.model_answer ?? "");
  const [busy, setBusy] = useState<"correct" | "wrong" | "clear" | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function run(action: "correct" | "wrong" | "clear") {
    setBusy(action);
    setError(null);
    try {
      const outcome =
        action === "clear" && attempt
          ? await unwrap(supabase().rpc("admin_delete_gauntlet_attempt", { p_attempt_id: attempt.id }))
          : await unwrap(
              supabase().rpc("admin_log_gauntlet_attempt", {
                p_problem_id: problemId,
                p_model: cell.model.model,
                p_try_number: cell.tryNumber,
                p_is_correct: action === "correct",
                p_model_answer: answer.trim(),
                p_mode: cell.model.mode,
                p_tools_on: cell.model.tools_on,
              }),
            );
      onSaved(outcome, action === "clear" ? "cleared" : `logged as ${action}`);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(null);
    }
  }

  return (
    <div className="mt-4 space-y-4 rounded-2xl border border-white/12 bg-white/[0.03] p-4">
      <p className="text-sm text-snow">
        {cell.model.model}, try {cell.tryNumber}
        {attempt && <span className="text-fog"> (logged {attempt.is_correct ? "correct" : "wrong"})</span>}
      </p>
      <div className="space-y-2">
        <label htmlFor={`${id}-answer`} className="block text-sm text-fog">
          What the model answered (optional)
        </label>
        <input
          id={`${id}-answer`}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          maxLength={2000}
          autoComplete="off"
          autoFocus
          className={`${inputClass} font-mono`}
        />
      </div>
      <div className="flex flex-wrap gap-3">
        <SecondaryButton type="button" onClick={() => run("wrong")} disabled={busy !== null}>
          {busy === "wrong" ? "Saving…" : "Wrong"}
        </SecondaryButton>
        <SecondaryButton type="button" onClick={() => run("correct")} disabled={busy !== null}>
          {busy === "correct" ? "Saving…" : "Correct"}
        </SecondaryButton>
        {attempt && (
          <SecondaryButton type="button" onClick={() => run("clear")} disabled={busy !== null}>
            {busy === "clear" ? "Clearing…" : "Clear this try"}
          </SecondaryButton>
        )}
        <SecondaryButton type="button" onClick={onCancel} disabled={busy !== null}>
          Close
        </SecondaryButton>
      </div>
      <p className="text-xs text-fog">Be generous to the model: any answer equivalent to the setter&apos;s counts as correct.</p>
      {error && <Notice tone="error">{error}</Notice>}
    </div>
  );
}

/** Adds a model column to every problem's grid. Nothing is saved until its first try is logged. */
export function AddModelForm({ existing, onAdd }: { existing: string[]; onAdd: (m: GauntletModel) => void }) {
  const id = useId();
  const [error, setError] = useState<string | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const model = String(data.get("model") ?? "").trim();
    const mode = String(data.get("mode") ?? "").trim();
    if (model.length < 1 || model.length > 120) {
      setError("Name the model in 1–120 characters.");
    } else if (existing.some((m) => m.toLowerCase() === model.toLowerCase())) {
      setError("That model is already in the list.");
    } else {
      setError(null);
      onAdd({ model, mode, tools_on: data.get("tools") === "on" });
      form.reset();
      document.getElementById(`${id}-model`)?.focus();
      return;
    }
    document.getElementById(`${id}-model`)?.focus();
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] sm:items-end">
        <div className="space-y-2">
          <label htmlFor={`${id}-model`} className="block text-sm text-fog">
            Model
          </label>
          <input
            id={`${id}-model`}
            name="model"
            maxLength={120}
            autoComplete="off"
            placeholder="e.g. GPT-5"
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? `${id}-error` : undefined}
            onChange={() => error && setError(null)}
            className={inputClass}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor={`${id}-mode`} className="block text-sm text-fog">
            Mode
          </label>
          <input
            id={`${id}-mode`}
            name="mode"
            maxLength={120}
            autoComplete="off"
            placeholder="e.g. thinking, high effort"
            className={inputClass}
          />
        </div>
        <label className="flex items-center gap-2 py-3 text-sm text-snow">
          <input type="checkbox" name="tools" defaultChecked className="size-4 accent-snow" />
          Tools on
        </label>
        <SecondaryButton type="submit">Add model</SecondaryButton>
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm text-rose-300">
          {error}
        </p>
      )}
    </form>
  );
}
