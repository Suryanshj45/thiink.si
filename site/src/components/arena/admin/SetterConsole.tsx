"use client";

/**
 * Setter console phase 1: schedule + auto-phase, editorial editor,
 * announcements/clarifications, participants/grading, preflight, clone.
 * Backed by migration 0006; until it is applied every section degrades to a
 * clear notice instead of breaking the existing organizer console.
 */

import Link from "next/link";
import { useCallback, useState, type FormEvent } from "react";
import { ProblemStatement } from "@/components/arena/ProblemStatement";
import { errorMessage, formatWhen, unwrap, useLoad, type RoundOverview } from "@/lib/rounds";
import { supabase } from "@/lib/supabase";
import { Field, inputClass, Notice, Panel, PrimaryButton, SecondaryButton } from "../form";

type ProblemLite = { id: string; letter: string | null; title: string };
type Editorial = {
  id: string; problem_id: string | null; letter: string | null;
  title: string; body: string; status: string; publish_at: string | null;
};
type Announcement = {
  id: string; problem_id: string | null; letter: string | null; kind: string;
  audience: string; title: string; body: string; pinned: boolean;
  status: string; publish_at: string | null; created_at: string;
};
type Participant = {
  user_id: string; handle: string; as_solver: boolean; as_setter: boolean;
  source: string | null; registered_at: string; submissions: number;
  accepted: number; upsolve_accepted: number; has_decision_log: boolean;
  decision_log_score: number | null; defence_score: number | null; manual_score: number | null;
};
type DecisionLog = {
  user_id: string; handle: string; tools: string; approach: string;
  verification: string; failures: string; hardest: string; feedback: string;
  submitted_at: string; updated_at: string;
};
type AuditEntry = {
  id: number; action: string; entity: string; detail: Record<string, unknown>;
  actor_handle: string | null; created_at: string;
};
type Preflight = {
  phase: string; auto_phase: boolean; derived_phase: string | null;
  checks: { id: string; ok: boolean; detail: string }[];
};

/** RPCs added by migration 0006 are not in the generated types yet. */
async function rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
  const db = supabase() as unknown as {
    rpc: (n: string, a: Record<string, unknown>) => PromiseLike<{
      data: T | null; error: { code?: string; message?: string } | null;
    }>;
  };
  return unwrap(db.rpc(name, args));
}

function toLocalInput(iso: string | null | undefined): string {
  if (!iso) return "";
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function fromLocalInput(value: string): string | null {
  if (!value) return null;
  const ms = new Date(value).getTime();
  return Number.isNaN(ms) ? null : new Date(ms).toISOString();
}

const SCHEDULE_FIELDS = [
  ["announce_at", "Announce at"],
  ["registration_opens_at", "Registration opens"],
  ["registration_closes_at", "Registration closes"],
  ["defence_starts_at", "Defence starts"],
  ["defence_ends_at", "Defence ends"],
  ["editorial_publishes_at", "Editorial publishes"],
  ["results_publishes_at", "Results publish"],
] as const;

export function SetterConsole({
  round, problems, onChanged, showFlash,
}: {
  round: RoundOverview;
  problems: ProblemLite[];
  onChanged: () => void;
  showFlash: (text: string, tone?: "success" | "error") => void;
}) {
  const [editingAnnouncement, setEditingAnnouncement] = useState<Announcement | null>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [editingEditorial, setEditingEditorial] = useState<string>("intro");
  const [search, setSearch] = useState("");

  const load = useCallback(async () => {
    const [eds, anns, parts, pre] = await Promise.all([
      rpc<Editorial[]>("get_editorials", { p_round_id: round.id }),
      rpc<Announcement[]>("get_announcements", { p_round_id: round.id }),
      rpc<Participant[]>("admin_list_participants", { p_round_id: round.id }),
      rpc<Preflight>("admin_round_preflight", { p_round_id: round.id }),
    ]);
    // Decision logs (0005) and audit (0006) are read-only viewers: a
    // failure there must not take the whole console down with it.
    const [logs, audit] = await Promise.all([
      rpc<DecisionLog[]>("admin_list_decision_logs", { p_round_id: round.id })
        .then((rows) => ({ rows: rows ?? [], error: null as string | null }))
        .catch((e: unknown) => ({ rows: [] as DecisionLog[], error: errorMessage(e) })),
      rpc<AuditEntry[]>("admin_list_audit", { p_round_id: round.id, p_limit: 50 })
        .then((rows) => ({ rows: rows ?? [], error: null as string | null }))
        .catch((e: unknown) => ({ rows: [] as AuditEntry[], error: errorMessage(e) })),
    ]);
    return {
      editorials: eds ?? [], announcements: anns ?? [],
      participants: parts ?? [], preflight: pre as Preflight | null,
      decisionLogs: logs.rows, decisionLogsError: logs.error,
      audit: audit.rows, auditError: audit.error,
    };
  }, [round.id]);
  const { state, reload, reloading } = useLoad(`setter:${round.id}`, load);
  const available = state.status === "ready" ? true : state.status === "error" ? false : null;
  const loadError = state.status === "error" ? state.error : null;
  const editorials = state.status === "ready" ? state.data.editorials : [];
  const announcements = state.status === "ready" ? state.data.announcements : [];
  const participants = state.status === "ready" ? state.data.participants : [];
  const preflight = state.status === "ready" ? state.data.preflight : null;
  const decisionLogs = state.status === "ready" ? state.data.decisionLogs : [];
  const decisionLogsError = state.status === "ready" ? state.data.decisionLogsError : null;
  const audit = state.status === "ready" ? state.data.audit : [];
  const auditError = state.status === "ready" ? state.data.auditError : null;

  async function run(key: string, fn: () => Promise<string>) {
    setBusy(key);
    setError(null);
    try {
      showFlash(await fn());
      reload();
      onChanged();
    } catch (e) {
      setError(errorMessage(e));
    } finally {
      setBusy(null);
    }
  }

  if (available === null) {
    return <Panel title="Setter console"><p className="text-fog">Loading setter tools…</p></Panel>;
  }
  if (!available) {
    return (
      <Panel title="Setter console" lead="Schedule, editorial, announcements, grading, preflight and clone.">
        <Notice tone="error">Couldn&apos;t load setter tools: {loadError?.message}</Notice>
        <SecondaryButton type="button" onClick={reload} disabled={reloading}>{reloading ? "Retrying…" : "Try again"}</SecondaryButton>
      </Panel>
    );
  }

  const lettered = problems.filter((p) => p.letter);
  const currentEditorial =
    editorials.find((e) =>
      editingEditorial === "intro" ? e.problem_id === null : e.problem_id === editingEditorial) ?? null;
  const visibleParticipants = participants.filter((p) =>
    p.handle.toLowerCase().includes(search.trim().toLowerCase()));

  function exportCsv() {
    const head = "handle,as_solver,as_setter,source,registered_at,submissions,accepted,upsolve_accepted,decision_log,decision_log_score,defence_score,manual_score";
    const cell = (v: unknown) => { const s = String(v ?? ""); const safe = /^[=+\-@]/.test(s) ? `'${s}` : s; return `"${safe.replaceAll('"', '""')}"`; };
    const rows = participants.map((p) => [
      p.handle, p.as_solver, p.as_setter, p.source ?? "", p.registered_at, p.submissions,
      p.accepted, p.upsolve_accepted, p.has_decision_log,
      p.decision_log_score ?? "", p.defence_score ?? "", p.manual_score ?? "",
    ].map(cell).join(","));
    const url = URL.createObjectURL(new Blob([[head, ...rows].join("\n")], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `round-${round.id}-participants.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-8">
      {error && <Notice tone="error">{error}</Notice>}

      <Panel
        title="Schedule"
        lead="Registration, defence, editorial and results times. Auto-phase is opt-in: when on, the phase follows this schedule (never opens solving without lettered problems, never finishes before results time)."
      >
        <form key={JSON.stringify([round.announce_at,round.registration_opens_at,round.registration_closes_at,round.defence_starts_at,round.defence_ends_at,round.editorial_publishes_at,round.results_publishes_at,round.auto_phase])}
          className="space-y-5"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const args: Record<string, unknown> = { p_round_id: round.id };
            for (const [name] of SCHEDULE_FIELDS) {
              args[`p_${name}`] = fromLocalInput(String(data.get(name) ?? ""));
            }
            args.p_auto_phase = data.get("auto_phase") === "on";
            void run("schedule", async () => {
              await rpc("admin_update_schedule", args);
              return "Saved the schedule.";
            });
          }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            {SCHEDULE_FIELDS.map(([name, label]) => (
              <Field key={name} id={`sched-${name}`} label={label}
                hint={name === "registration_opens_at" ? "Leave empty for legacy behaviour (open until solve starts)." : undefined}>
                <input id={`sched-${name}`} type="datetime-local" name={name}
                  defaultValue={toLocalInput(round[name])}
                  className={`${inputClass} [color-scheme:dark]`} />
              </Field>
            ))}
          </div>
          <p className="text-sm text-fog">
            Solve window (set in Round details):{" "}
            {round.solve_starts_at && round.solve_ends_at
              ? `${formatWhen(round.solve_starts_at)} → ${formatWhen(round.solve_ends_at)}`
              : "not set"}
            {preflight?.derived_phase && preflight.derived_phase !== round.phase
              ? ` · Schedule currently implies phase “${preflight.derived_phase}”.`
              : ""}
          </p>
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-sm text-fog">
            <input type="checkbox" name="auto_phase" defaultChecked={round.auto_phase ?? false}
              className="mt-1 size-4 shrink-0 accent-[var(--color-machine)]" />
            <span>
              <span className="text-snow">Auto-phase from schedule.</span> Off keeps manual phase
              control (Round 1 behaviour). Turning it on lets “Apply due phase” — and a scheduler,
              once wired — move draft → setting at registration open, → solving at solve start,
              → finished at results time.
            </span>
          </label>
          <div className="flex flex-wrap gap-3">
            <PrimaryButton type="submit" busy={busy === "schedule"} className="sm:w-auto">
              {busy === "schedule" ? "Saving…" : "Save schedule"}
            </PrimaryButton>
            <SecondaryButton type="button" disabled={busy !== null}
              onClick={() => { if (!window.confirm("Apply the schedule phase now? This can open or close the round for participants.")) return; void run("auto", async () => {
                const res = await rpc<{ phase: string; changed: boolean; reason?: string }>(
                  "admin_apply_auto_phase", { p_round_id: round.id });
                return res.changed
                  ? `Auto-phase moved the round to ${res.phase}.`
                  : `No phase change due (${res.reason ?? "already in step"}). Phase stays ${res.phase}.`;
              }); }}>
              Apply due phase now
            </SecondaryButton>
          </div>
        </form>
      </Panel>

      <Panel
        title="Preflight"
        lead="Read-only launch checks. Secrets are counted, never shown."
      >
        {preflight ? (
          <ul className="space-y-2 text-sm">
            {preflight.checks.map((c) => (
              <li key={c.id} className="flex gap-3">
                <span aria-hidden className={c.ok ? "text-success" : "text-human"}>{c.ok ? "✓" : "!"}</span>
                <span className="text-fog"><span className="text-snow">{c.id.replaceAll("_", " ")}:</span> {c.detail}</span>
              </li>
            ))}
          </ul>
        ) : <p className="text-fog">No preflight result.</p>}
        <p className="mt-4 flex flex-wrap gap-x-4 text-sm">
          <Link href={`/round/?id=${round.id}`} className="text-snow underline-offset-4 hover:underline">Preview as participant</Link>
          <Link href={`/round/solve/?id=${round.id}`} className="text-snow underline-offset-4 hover:underline">Test solve room</Link>
          <Link href={`/round/editorial/?id=${round.id}`} className="text-snow underline-offset-4 hover:underline">Preview editorial page</Link>
        </p>
      </Panel>

      <Panel
        title="Editorial"
        lead="Round intro plus one editorial per problem, Markdown + LaTeX. Published editorials stay spoiler-gated until the solve window ends; after that, upsolve submissions open and never touch contest standings."
      >
        <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Choose editorial">
          {[{ id: "intro", label: "Round intro" },
            ...lettered.map((p) => ({ id: p.id, label: `${p.letter}. ${p.title}` }))].map((t) => (
            <button key={t.id} type="button" aria-pressed={editingEditorial === t.id}
              onClick={() => setEditingEditorial(t.id)}
              className={`rounded-full border px-3 py-1 text-sm transition ${
                editingEditorial === t.id
                  ? "border-snow/60 bg-white/[0.07] text-snow"
                  : "border-white/12 text-fog hover:text-snow"}`}>
              {t.label}
              {editorials.some((e) => (t.id === "intro" ? e.problem_id === null : e.problem_id === t.id))
                ? " ●" : ""}
            </button>
          ))}
        </div>
        <form
          key={editingEditorial + (currentEditorial?.id ?? "new") + (currentEditorial?.body ?? "") + (currentEditorial?.status ?? "")}
          className="space-y-5"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            const status = String(data.get("status") ?? "draft");
            void run("editorial", async () => {
              await rpc("admin_upsert_editorial", {
                p_round_id: round.id,
                p_problem_id: editingEditorial === "intro" ? null : editingEditorial,
                p_title: String(data.get("title") ?? "Editorial"),
                p_body: String(data.get("body") ?? ""),
                p_status: status,
                p_publish_at: fromLocalInput(String(data.get("publish_at") ?? "")),
              });
              return status === "published" ? "Editorial published (spoiler gate still applies)." : "Editorial draft saved.";
            });
          }}
        >
          <Field id="ed-title" label="Title">
            <input id="ed-title" name="title" defaultValue={currentEditorial?.title ?? "Editorial"}
              maxLength={160} className={inputClass} />
          </Field>
          <Field id="ed-body" label="Body (Markdown + $LaTeX$)">
            <textarea id="ed-body" name="body" rows={12} defaultValue={currentEditorial?.body ?? ""}
              className={`${inputClass} font-mono text-sm`} />
          </Field>
          {currentEditorial?.body && (
            <details className="disclosure">
              <summary className="cursor-pointer text-sm text-snow">Preview</summary>
              <div className="mt-3 rounded-2xl border border-white/10 p-4">
                <ProblemStatement statement={currentEditorial.body} title={currentEditorial.title} />
              </div>
            </details>
          )}
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="ed-status" label="Status">
              <select id="ed-status" name="status" defaultValue={currentEditorial?.status ?? "draft"}
                className={`${inputClass} appearance-none`}>
                <option value="draft">Draft (organizers only)</option>
                <option value="published">Published (after solve ends)</option>
              </select>
            </Field>
            <Field id="ed-publish" label="Publish at (optional)">
              <input id="ed-publish" type="datetime-local" name="publish_at"
                defaultValue={toLocalInput(currentEditorial?.publish_at ?? null)}
                className={`${inputClass} [color-scheme:dark]`} />
            </Field>
          </div>
          <PrimaryButton type="submit" busy={busy === "editorial"} className="sm:w-auto">
            {busy === "editorial" ? "Saving…" : "Save editorial"}
          </PrimaryButton>
        </form>
      </Panel>

      <Panel
        title="Announcements & clarifications"
        lead="Published items appear on the round page (and solve room) at their publish time. Clarifications can point at one problem."
      >
        {announcements.length > 0 && (
          <ul className="mb-6 divide-y divide-white/8 text-sm">
            {announcements.map((a) => (
              <li key={a.id} className="flex flex-wrap items-baseline justify-between gap-3 py-3">
                <span className="text-fog">
                  <span className="text-snow">{a.pinned ? "📌 " : ""}{a.title}</span>{" "}
                  · {a.kind}{a.letter ? ` · problem ${a.letter}` : ""} · {a.audience} · {a.status}
                  {a.publish_at ? ` · ${formatWhen(a.publish_at)}` : ""}
                </span>
                <span className="flex gap-3"><button type="button" disabled={busy !== null} className="text-fog underline-offset-4 hover:text-snow hover:underline" onClick={() => setEditingAnnouncement(a)}>Edit</button>
                <button type="button" disabled={busy !== null}
                  className="text-fog underline-offset-4 hover:text-snow hover:underline"
                  onClick={() => { if (!window.confirm(`Delete announcement “${a.title}”?`)) return; void run("ann-del", async () => {
                    await rpc("admin_delete_announcement", { p_announcement_id: a.id });
                    return "Announcement removed.";
                  }); }}>
                  Delete
                </button></span>
              </li>
            ))}
          </ul>
        )}
        <form key={editingAnnouncement?.id ?? "new-ann"}
          className="space-y-5"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = new FormData(form);
            void run("announcement", async () => {
              await rpc("admin_upsert_announcement", {
                p_id: editingAnnouncement?.id ?? null,
                p_round_id: round.id,
                p_kind: String(data.get("kind") ?? "announcement"),
                p_audience: String(data.get("audience") ?? "all"),
                p_title: String(data.get("title") ?? ""),
                p_body: String(data.get("body") ?? ""),
                p_pinned: data.get("pinned") === "on",
                p_status: String(data.get("status") ?? "draft"),
                p_publish_at: fromLocalInput(String(data.get("publish_at") ?? "")),
                p_problem_id: String(data.get("problem_id") ?? "") || null,
              });
              form.reset(); setEditingAnnouncement(null);
              return "Announcement saved.";
            });
          }}
        >
          <Field id="ann-title" label="Title">
            <input id="ann-title" name="title" maxLength={160} required defaultValue={editingAnnouncement?.title ?? ""} className={inputClass} />
          </Field>
          <Field id="ann-body" label="Body">
            <textarea id="ann-body" name="body" rows={4} defaultValue={editingAnnouncement?.body ?? ""} className={inputClass} />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="ann-kind" label="Kind">
              <select id="ann-kind" name="kind" defaultValue={editingAnnouncement?.kind ?? "announcement"} className={`${inputClass} appearance-none`}>
                <option value="announcement">Announcement</option>
                <option value="clarification">Clarification</option>
              </select>
            </Field>
            <Field id="ann-problem" label="Problem (clarifications)">
              <select id="ann-problem" name="problem_id" defaultValue={editingAnnouncement?.problem_id ?? ""} className={`${inputClass} appearance-none`}>
                <option value="">Whole round</option>
                {lettered.map((p) => <option key={p.id} value={p.id}>{p.letter}. {p.title}</option>)}
              </select>
            </Field>
            <Field id="ann-audience" label="Audience">
              <select id="ann-audience" name="audience" defaultValue={editingAnnouncement?.audience ?? "all"} className={`${inputClass} appearance-none`}>
                <option value="all">Everyone</option>
                <option value="registered">Registered participants</option>
              </select>
            </Field>
            <Field id="ann-status" label="Status">
              <select id="ann-status" name="status" defaultValue={editingAnnouncement?.status ?? "draft"} className={`${inputClass} appearance-none`}>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </Field>
            <Field id="ann-publish" label="Publish at (optional)">
              <input id="ann-publish" type="datetime-local" name="publish_at" defaultValue={toLocalInput(editingAnnouncement?.publish_at)}
                className={`${inputClass} [color-scheme:dark]`} />
            </Field>
            <label className="flex cursor-pointer items-center gap-3 self-end pb-3 text-sm text-fog">
              <input type="checkbox" name="pinned" defaultChecked={editingAnnouncement?.pinned ?? false} className="size-4 accent-[var(--color-machine)]" />
              Pin to top
            </label>
          </div>
          <PrimaryButton type="submit" busy={busy === "announcement"} className="sm:w-auto">
            {busy === "announcement" ? "Saving…" : editingAnnouncement ? "Save announcement" : "Add announcement"}
          </PrimaryButton>
        </form>
      </Panel>

      <Panel
        title="Participants & grading"
        lead="Search, export CSV, and score decision log / defence / manual components. Task scores stay with the offline checker; these add on top."
      >
        <div className="mb-5 flex flex-wrap items-center gap-3">
          <input aria-label="Search participants" placeholder="Search handle…"
            value={search} onChange={(e) => setSearch(e.target.value)}
            className={`${inputClass} max-w-xs`} />
          <SecondaryButton type="button" onClick={exportCsv} disabled={participants.length === 0}>
            Export CSV ({participants.length})
          </SecondaryButton>
        </div>
        {visibleParticipants.length === 0 ? (
          <p className="text-fog">No participants{search ? " match that search" : " yet"}.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-white/10 text-fog">
                  <th className="py-2 pr-3 font-medium">Handle</th>
                  <th className="py-2 pr-3 font-medium">Source</th>
                  <th className="py-2 pr-3 font-medium">Accepted</th>
                  <th className="py-2 pr-3 font-medium">Decision log</th>
                  <th className="py-2 pr-3 font-medium">Log /1000</th>
                  <th className="py-2 pr-3 font-medium">Defence /1000</th>
                  <th className="py-2 font-medium">Manual</th>
                </tr>
              </thead>
              <tbody>
                {visibleParticipants.map((p) => (
                  <tr key={p.user_id} className="border-b border-white/6">
                    <td className="py-2 pr-3 text-snow">@{p.handle}</td>
                    <td className="py-2 pr-3 text-fog">{p.source ?? "—"}</td>
                    <td className="py-2 pr-3 text-fog">
                      {p.accepted}{p.upsolve_accepted ? ` (+${p.upsolve_accepted} upsolve)` : ""}
                    </td>
                    <td className="py-2 pr-3 text-fog">{p.has_decision_log ? "yes" : "no"}</td>
                    {(["decision_log", "defence", "manual"] as const).map((component) => (
                      <td key={component} className="py-2 pr-3">
                        <GradeInput key={`${p.user_id}:${component}:${component === "decision_log" ? p.decision_log_score : component === "defence" ? p.defence_score : p.manual_score}`}
                          label={`${component.replace("_"," ")} score for @${p.handle}`}
                          initial={component === "decision_log" ? p.decision_log_score
                            : component === "defence" ? p.defence_score : p.manual_score}
                          disabled={busy !== null}
                          onSave={(score) => void run("grade", async () => {
                            await rpc("admin_set_grade", {
                              p_round_id: round.id, p_user_id: p.user_id,
                              p_component: component, p_score: score, p_max_score: 1000,
                            });
                            return `Saved ${component.replace("_", " ")} score for @${p.handle}.`;
                          })}
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Panel>

      <Panel
        title="Decision logs"
        lead="What each solver declared: tools, approach, verification, failures. Read-only; score them in Participants & grading above."
      >
        {decisionLogsError ? (
          <Notice tone="error">Couldn&apos;t load decision logs: {decisionLogsError}</Notice>
        ) : decisionLogs.length === 0 ? (
          <p className="text-fog">No decision logs submitted yet.</p>
        ) : (
          <div className="space-y-3">
            {decisionLogs.map((log) => (
              <details key={log.user_id} className="disclosure rounded-2xl border border-white/10 p-4">
                <summary className="cursor-pointer text-sm text-snow">
                  @{log.handle}
                  <span className="text-fog"> · updated {formatWhen(log.updated_at)}</span>
                </summary>
                <dl className="mt-4 space-y-4 text-sm">
                  {([
                    ["Tools", log.tools],
                    ["Approach", log.approach],
                    ["Verification", log.verification],
                    ["Failures", log.failures],
                    ["Hardest part", log.hardest],
                    ["Feedback", log.feedback],
                  ] as const)
                    .filter(([, value]) => value.trim() !== "")
                    .map(([label, value]) => (
                      <div key={label}>
                        <dt className="font-medium text-snow">{label}</dt>
                        <dd className="mt-1 whitespace-pre-wrap break-words leading-6 text-fog">{value}</dd>
                      </div>
                    ))}
                </dl>
              </details>
            ))}
          </div>
        )}
      </Panel>

      <Panel
        title="Audit log"
        lead="Append-only record of organizer actions on this round, newest first (latest 50)."
      >
        {auditError ? (
          <Notice tone="error">Couldn&apos;t load the audit log: {auditError}</Notice>
        ) : audit.length === 0 ? (
          <p className="text-fog">No organizer actions recorded yet.</p>
        ) : (
          <ul className="divide-y divide-white/8 text-sm">
            {audit.map((entry) => (
              <li key={entry.id} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 py-2.5">
                <span className="text-fog">{formatWhen(entry.created_at)}</span>
                <span className="font-medium text-snow">{entry.action.replaceAll("_", " ")}</span>
                {entry.entity && <span className="font-mono text-xs text-fog">{entry.entity}</span>}
                {entry.actor_handle && <span className="text-fog">by @{entry.actor_handle}</span>}
                {Object.keys(entry.detail ?? {}).length > 0 && (
                  <span className="w-full break-all font-mono text-xs text-fog">
                    {JSON.stringify(entry.detail)}
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </Panel>

      <Panel
        title="Clone round"
        lead="Copies settings, problems, editorial and announcement drafts into a new hidden draft. Participants, submissions and grades never clone. Secrets copy only if you tick the box — without them, problems arrive unlettered until you seal an answer and letter them, so a clone can never open solving unjudgeable."
      >
        <form
          className="grid gap-5 sm:grid-cols-3"
          onSubmit={(e: FormEvent<HTMLFormElement>) => {
            e.preventDefault();
            const data = new FormData(e.currentTarget);
            if (!window.confirm("Clone this round as a new hidden draft?")) return;
            void run("clone", async () => {
              const created = await rpc<{ id: number }>("admin_clone_round", {
                p_source_round_id: round.id,
                p_title: String(data.get("title") ?? ""),
                p_shift_days: Number(data.get("shift") ?? 0) || 0,
                p_include_secrets: data.get("secrets") === "on",
              });
              return `Cloned as draft round #${created.id}. Open it from the organizer console.`;
            });
          }}
        >
          <Field id="clone-title" label="New title">
            <input id="clone-title" name="title" required maxLength={120}
              defaultValue={`${round.title} (copy)`} className={inputClass} />
          </Field>
          <Field id="clone-shift" label="Shift schedule (days)">
            <input id="clone-shift" name="shift" type="number" defaultValue={0} className={inputClass} />
          </Field>
          <label className="flex cursor-pointer items-center gap-3 self-end pb-3 text-sm text-fog">
            <input type="checkbox" name="secrets" className="size-4 accent-[var(--color-machine)]" />
            Include sealed answers
          </label>
          <PrimaryButton type="submit" busy={busy === "clone"} className="sm:w-auto">
            {busy === "clone" ? "Cloning…" : "Clone as draft"}
          </PrimaryButton>
        </form>
      </Panel>
    </div>
  );
}

function GradeInput({ initial, disabled, onSave, label }: {
  initial: number | null; disabled: boolean; onSave: (score: number) => void; label: string;
}) {
  const [value, setValue] = useState(initial === null ? "" : String(initial));
  return (
    <span className="flex items-center gap-2">
      <input aria-label={label} min={0} max={1000} type="number" inputMode="decimal" value={value} disabled={disabled}
        onChange={(e) => setValue(e.target.value)}
        className="w-20 rounded-lg border border-white/15 bg-ink/60 px-2 py-1.5 text-snow" />
      <button type="button" disabled={disabled || value.trim() === ""}
        className="text-fog underline-offset-4 hover:text-snow hover:underline disabled:opacity-50"
        onClick={() => { const n = Number(value); if (Number.isFinite(n) && n >= 0 && n <= 1000) onSave(n); else window.alert("Score must be between 0 and 1000."); }}>
        Save
      </button>
    </span>
  );
}
