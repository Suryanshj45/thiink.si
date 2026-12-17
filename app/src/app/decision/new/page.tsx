"use client";

import { Suspense, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import InviteGate, { getInviteCode } from "@/components/InviteGate";
import { TEMPLATES } from "@/lib/templates";
import type { DecisionIntake } from "@/lib/types";

const VALUES = ["freedom", "learning", "impact", "security", "income", "family", "health"];
const inputCls = "w-full rounded-lg border border-white/15 bg-ink px-3 py-2 text-sm";
const labelCls = "block text-sm font-medium";

function IntakeForm() {
  const router = useRouter();
  const params = useSearchParams();
  const template = useMemo(
    () => TEMPLATES.find((t) => t.id === params.get("template")),
    [params],
  );
  const [form, setForm] = useState<DecisionIntake>({
    question: template?.intake.question ?? "",
    options: template?.intake.options ?? ["", ""],
    context: template?.intake.context ?? "",
    constraints: "",
    success: "",
    fear: template?.intake.fear ?? "",
    horizon: template?.intake.horizon ?? "1 year",
    reversibility: template?.intake.reversibility ?? "costly_to_reverse",
    values: template?.intake.values ?? ["freedom", "learning"],
  });
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const set = (patch: Partial<DecisionIntake>) => setForm((f) => ({ ...f, ...patch }));

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setStatus(null);
    try {
      const res = await fetch("/api/council", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          ...(getInviteCode() ? { "x-invite-code": getInviteCode() as string } : {}),
        },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        // Scaffold: API returns 501 until LLM/search providers are wired.
        window.localStorage.setItem("thiink:last-intake", JSON.stringify(form));
        setStatus(data?.error ?? "Council API not wired yet — intake saved locally.");
        router.push("/council");
        return;
      }
      window.localStorage.setItem("thiink:last-brief", JSON.stringify(data.brief));
      router.push("/brief");
    } catch {
      setStatus("Network error. Your intake is still in the form.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mx-auto max-w-2xl space-y-5 pt-6">
      <h1 className="font-serif text-4xl tracking-tight">Bring a decision</h1>
      <div>
        <label className={labelCls} htmlFor="q">The decision</label>
        <input id="q" required minLength={8} className={inputCls} value={form.question}
          onChange={(e) => set({ question: e.target.value })}
          placeholder="Should I…?" />
      </div>
      <div className="space-y-2">
        <span className={labelCls}>Options you are weighing</span>
        {form.options.map((opt, i) => (
          <input key={i} required className={inputCls} value={opt}
            aria-label={`Option ${i + 1}`}
            onChange={(e) => {
              const options = [...form.options];
              options[i] = e.target.value;
              set({ options });
            }} />
        ))}
        {form.options.length < 4 && (
          <button type="button" className="text-sm text-fog hover:text-snow"
            onClick={() => set({ options: [...form.options, ""] })}>
            + Add option
          </button>
        )}
      </div>
      {(
        [
          ["context", "Context", "What the council needs to know. Redact names/numbers if you prefer."],
          ["constraints", "Constraints", "Money, time, dependents, deadlines…"],
          ["success", "What success looks like", ""],
          ["fear", "Biggest fear", ""],
        ] as const
      ).map(([key, label, hint]) => (
        <div key={key}>
          <label className={labelCls} htmlFor={key}>{label}</label>
          <textarea id={key} rows={3} className={inputCls} value={form[key]}
            placeholder={hint} onChange={(e) => set({ [key]: e.target.value })} />
        </div>
      ))}
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls} htmlFor="horizon">Time horizon</label>
          <select id="horizon" className={inputCls} value={form.horizon}
            onChange={(e) => set({ horizon: e.target.value as DecisionIntake["horizon"] })}>
            {["3 months", "1 year", "3 years", "5+ years"].map((h) => <option key={h}>{h}</option>)}
          </select>
        </div>
        <div>
          <label className={labelCls} htmlFor="rev">Reversibility</label>
          <select id="rev" className={inputCls} value={form.reversibility}
            onChange={(e) => set({ reversibility: e.target.value as DecisionIntake["reversibility"] })}>
            <option value="easily_reversible">Easily reversible</option>
            <option value="costly_to_reverse">Costly to reverse</option>
            <option value="mostly_irreversible">Mostly irreversible</option>
          </select>
        </div>
      </div>
      <div>
        <span className={labelCls}>What matters most (pick up to 4)</span>
        <div className="mt-2 flex flex-wrap gap-2">
          {VALUES.map((v) => {
            const active = form.values.includes(v);
            return (
              <button key={v} type="button" aria-pressed={active}
                className={`rounded-full border px-3 py-1 text-sm ${active ? "border-machine text-snow" : "border-white/15 text-fog"}`}
                onClick={() =>
                  set({ values: active ? form.values.filter((x) => x !== v) : [...form.values, v].slice(0, 4) })
                }>
                {v}
              </button>
            );
          })}
        </div>
      </div>
      {status && <p className="text-sm text-human">{status}</p>}
      <button disabled={busy} className="rounded-full bg-duo px-6 py-3 font-medium text-ink disabled:opacity-60">
        {busy ? "Convening the council…" : "Convene the council"}
      </button>
      <p className="text-xs text-fog">
        Private details are kept out of research queries. Not financial, medical or legal advice.
      </p>
    </form>
  );
}

export default function NewDecisionPage() {
  return (
    <InviteGate>
      <Suspense fallback={null}>
        <IntakeForm />
      </Suspense>
    </InviteGate>
  );
}
