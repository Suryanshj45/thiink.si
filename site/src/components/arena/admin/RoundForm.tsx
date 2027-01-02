"use client";

import { useId, useState, type FormEvent } from "react";
import { errorMessage, RpcError, unwrap, type RoundKind, type RoundOverview } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { describedBy, Field, inputClass, Notice, PrimaryButton } from "../form";

type FieldName = "title" | "kind" | "closes" | "solveStart" | "solveEnd" | "max" | "minutes";
type Errors = Partial<Record<FieldName, string>>;
const FIELD_ORDER: FieldName[] = ["title", "kind", "closes", "solveStart", "solveEnd", "max", "minutes"];

export type EditableRound = Pick<
  RoundOverview,
  "id" | "title" | "kind" | "ai_allowed" | "setting_closes_at" | "solve_starts_at" | "solve_ends_at" | "max_problems_per_setter" | "check_minutes"
>;

/** "2026-12-03T18:17" in the browser's time zone, for <input type="datetime-local">. */
function toLocalInput(iso: string | null): string {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}

/** ISO time for a datetime-local value, read in the browser's time zone. Null when empty or invalid. */
function fromLocalInput(value: string): string | null {
  if (!value) return null;
  const ms = new Date(value).getTime();
  return Number.isNaN(ms) ? null : new Date(ms).toISOString();
}

function wholeNumber(raw: string, min: number, max: number): number | null {
  if (!/^\d+$/.test(raw)) return null;
  const n = Number(raw);
  return n >= min && n <= max ? n : null;
}

/** Creates a round (as a draft) or, given `round`, edits its details. Kind can't change after creation. */
export function RoundForm({ round, onSaved }: { round?: EditableRound; onSaved: (id: number) => void }) {
  const id = useId();
  const [kind, setKind] = useState<RoundKind>(round?.kind ?? "rated");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const fid = (name: FieldName) => `${id}-${name}`;
  const clear = (name: FieldName) => errors[name] && setErrors((e) => ({ ...e, [name]: undefined }));
  const aria = (name: FieldName, hint?: string) => ({
    id: fid(name),
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": describedBy(fid(name), errors[name], hint),
  });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();
    const title = text("title");
    const closes = fromLocalInput(text("closes"));
    const startRaw = kind === "rated" ? text("solveStart") : "";
    const endRaw = kind === "rated" ? text("solveEnd") : "";
    const solveStart = fromLocalInput(startRaw);
    const solveEnd = fromLocalInput(endRaw);
    const max = wholeNumber(text("max"), 1, 20);
    const minutes = kind === "round_zero" ? wholeNumber(text("minutes"), 10, 600) : (round?.check_minutes ?? 120);

    const found: Errors = {};
    if (title.length < 3 || title.length > 120) found.title = "Use 3–120 characters.";
    if (!closes) found.closes = "Pick when problem setting closes.";
    if (startRaw && !solveStart) found.solveStart = "Pick a valid time.";
    if (endRaw && !solveEnd) found.solveEnd = "Pick a valid time.";
    if (!found.solveStart && !found.solveEnd) {
      if (!solveStart !== !solveEnd) {
        found[solveStart ? "solveEnd" : "solveStart"] = "Set both ends of the solve window, or leave both empty.";
      } else if (solveStart && solveEnd && Date.parse(solveEnd) <= Date.parse(solveStart)) {
        found.solveEnd = "End the solve window after it starts.";
      }
    }
    if (max === null) found.max = "Use a whole number from 1 to 20.";
    if (minutes === null) found.minutes = "Use a whole number of minutes from 10 to 600.";

    setErrors(found);
    setFormError(null);
    const first = FIELD_ORDER.find((name) => found[name]);
    if (first || !closes || max === null || minutes === null) {
      if (first) document.getElementById(fid(first))?.focus();
      return;
    }

    setBusy(true);
    try {
      if (round) {
        await unwrap(
          supabase().rpc("admin_update_round", {
            p_round_id: round.id,
            p_title: title,
            p_setting_closes_at: closes,
            // The generated types miss that the solve window is nullable; null clears it.
            p_solve_starts_at: solveStart as string,
            p_solve_ends_at: solveEnd as string,
            p_max_problems_per_setter: max,
            p_check_minutes: minutes,
            p_ai_allowed: data.get("aiAllowed") === "on",
          }),
        );
        onSaved(round.id);
      } else {
        const created = await unwrap(
          supabase().rpc("admin_create_round", {
            p_title: title,
            p_kind: kind,
            p_setting_closes_at: closes,
            ...(solveStart && solveEnd ? { p_solve_starts_at: solveStart, p_solve_ends_at: solveEnd } : {}),
            p_max_problems_per_setter: max,
            p_check_minutes: minutes,
            p_ai_allowed: data.get("aiAllowed") === "on",
          }),
        );
        onSaved(created.id);
      }
    } catch (err) {
      const code = err instanceof RpcError ? err.code : null;
      const field: FieldName | undefined =
        code === "solve_window_invalid" || code === "solve_window_required" ? "solveEnd" : code === "kind_invalid" ? "kind" : undefined;
      if (field && (field !== "solveEnd" || kind === "rated")) {
        setErrors({ [field]: errorMessage(err) });
        document.getElementById(fid(field))?.focus();
      } else {
        setFormError(errorMessage(err));
      }
    } finally {
      setBusy(false);
    }
  }

  const tzHint = `In your time zone (${timeZone}).`;
  const windowHint = "Optional until you schedule the solve round.";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      <Field id={fid("title")} label="Title" error={errors.title}>
        <input
          {...aria("title")}
          name="title"
          defaultValue={round?.title}
          maxLength={120}
          autoComplete="off"
          placeholder="New rated round"
          onChange={() => clear("title")}
          className={inputClass}
        />
      </Field>

      {round ? (
        <p className="text-sm text-fog">
          Kind: <span className="text-snow">{kind === "round_zero" ? "Round zero" : "Rated"}</span>. It can&apos;t change
          after a round is created.
        </p>
      ) : (
        <Field id={fid("kind")} label="Kind" error={errors.kind}>
          <select
            {...aria("kind")}
            value={kind}
            onChange={(e) => {
              setKind(e.target.value as RoundKind);
              setErrors((x) => ({ ...x, kind: undefined, solveStart: undefined, solveEnd: undefined, minutes: undefined }));
            }}
            className={`${inputClass} appearance-none`}
          >
            <option value="rated">Rated (timed solve round)</option>
            <option value="round_zero">Round zero (retired, human-checked)</option>
          </select>
        </Field>
      )}

      <Field id={fid("closes")} label="Problem setting closes" hint={tzHint} error={errors.closes}>
        <input
          {...aria("closes", tzHint)}
          type="datetime-local"
          name="closes"
          defaultValue={toLocalInput(round?.setting_closes_at ?? null)}
          onChange={() => clear("closes")}
          className={`${inputClass} [color-scheme:dark]`}
        />
      </Field>

      {kind === "rated" && (
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id={fid("solveStart")} label="Solve round starts" hint={windowHint} error={errors.solveStart}>
            <input
              {...aria("solveStart", windowHint)}
              type="datetime-local"
              name="solveStart"
              defaultValue={toLocalInput(round?.solve_starts_at ?? null)}
              onChange={() => clear("solveStart")}
              className={`${inputClass} [color-scheme:dark]`}
            />
          </Field>
          <Field id={fid("solveEnd")} label="Solve round ends" hint={tzHint} error={errors.solveEnd}>
            <input
              {...aria("solveEnd", tzHint)}
              type="datetime-local"
              name="solveEnd"
              defaultValue={toLocalInput(round?.solve_ends_at ?? null)}
              onChange={() => clear("solveEnd")}
              className={`${inputClass} [color-scheme:dark]`}
            />
          </Field>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id={fid("max")} label="Problems per setter" error={errors.max}>
          <input
            {...aria("max")}
            name="max"
            inputMode="numeric"
            defaultValue={round?.max_problems_per_setter ?? 3}
            onChange={() => clear("max")}
            className={inputClass}
          />
        </Field>
        {kind === "round_zero" && (
          <Field id={fid("minutes")} label="Minutes per check" error={errors.minutes}>
            <input
              {...aria("minutes")}
              name="minutes"
              inputMode="numeric"
              defaultValue={round?.check_minutes ?? 120}
              onChange={() => clear("minutes")}
              className={inputClass}
            />
          </Field>
        )}
      </div>

      <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm leading-relaxed text-fog">
        <input
          type="checkbox"
          name="aiAllowed"
          defaultChecked={round?.ai_allowed ?? false}
          className="mt-1 size-4 shrink-0 accent-[var(--color-machine)]"
        />
        <span>
          <span className="text-snow">AI-allowed research round.</span> Participants may use AI tools, declare them
          in a decision log, and are scored offline on tasks, decision log and live defence. Leave off for
          classic no-AI rounds.
        </span>
      </label>

      {formError && <Notice tone="error">{formError}</Notice>}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        <PrimaryButton type="submit" busy={busy} className="sm:w-auto">
          {busy ? "Saving…" : round ? "Save changes" : "Create round"}
        </PrimaryButton>
        {!round && <p className="text-sm text-fog">New rounds start as hidden drafts.</p>}
      </div>
    </form>
  );
}
