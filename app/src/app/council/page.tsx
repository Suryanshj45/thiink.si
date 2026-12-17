"use client";

import Link from "next/link";
import type { DecisionIntake } from "@/lib/types";
import { useLocalStorageJson } from "@/lib/use-local-storage";

const MINDS = [
  { id: "researcher", name: "Researcher", note: "Gathers live evidence and cites sources." },
  { id: "sceptic", name: "Sceptic", note: "Red-teams assumptions and failure modes." },
  { id: "simulator", name: "Simulator", note: "Plays out scenarios over your horizon." },
  { id: "future_self", name: "You in 5 Years", note: "Values, regret, the long view." },
];

export default function CouncilPage() {
  const intake = useLocalStorageJson<DecisionIntake>("thiink:last-intake");

  return (
    <div className="mx-auto max-w-2xl pt-6">
      <h1 className="font-serif text-4xl tracking-tight">The council</h1>
      {intake ? (
        <p className="mt-3 text-fog">Deliberating: <span className="text-snow">{intake.question}</span></p>
      ) : (
        <p className="mt-3 text-fog">No decision yet. <Link className="underline" href="/decision/new">Bring one</Link>.</p>
      )}
      <div className="mt-8 space-y-4">
        {MINDS.map((m) => (
          <div key={m.id} className="rounded-2xl border border-white/10 bg-ink-2 p-5">
            <h2 className="font-serif text-xl">{m.name}</h2>
            <p className="mt-1 text-sm text-fog">{m.note}</p>
            <p className="mt-3 font-mono text-xs uppercase tracking-widest text-fog">
              Awaiting provider wiring (see /api/council TODOs)
            </p>
          </div>
        ))}
      </div>
      <Link href="/brief" className="mt-8 inline-block rounded-full border border-white/15 px-6 py-3 text-sm text-fog hover:text-snow">
        View decision brief →
      </Link>
    </div>
  );
}
