import Link from "next/link";
import { TEMPLATES } from "@/lib/templates";

const MINDS = [
  { name: "Researcher", role: "Evidence, base rates, live sources with citations." },
  { name: "Sceptic", role: "Red-teams your assumptions and failure modes." },
  { name: "Simulator", role: "Plays out scenarios over your time horizon." },
  { name: "You in 5 Years", role: "Values, regret, and the long view." },
];

export default function Home() {
  return (
    <div className="pt-10">
      <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">
        Personal decision superintelligence
      </p>
      <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
        Two minds. <span className="text-duo">One decision.</span>
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-fog">
        Bring a decision you have been circling for weeks. A council of four minds
        argues it out and returns a brief: recommendation, dissent, risks, and
        next actions — then remembers and follows up on the outcome.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/decision/new" className="rounded-full bg-duo px-6 py-3 font-medium text-ink">
          Bring a decision
        </Link>
        <Link href="/about" className="rounded-full border border-white/15 px-6 py-3 text-fog hover:text-snow">
          How it works
        </Link>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-2">
        {MINDS.map((m) => (
          <div key={m.name} className="rounded-2xl border border-white/10 bg-ink-2 p-5">
            <h2 className="font-serif text-xl">{m.name}</h2>
            <p className="mt-1 text-sm text-fog">{m.role}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-14 font-serif text-2xl">Start from a template</h2>
      <div className="mt-4 flex flex-wrap gap-2">
        {TEMPLATES.map((t) => (
          <Link
            key={t.id}
            href={`/decision/new?template=${t.id}`}
            className="rounded-full border border-white/15 px-4 py-2 text-sm text-fog hover:text-snow"
          >
            {t.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
