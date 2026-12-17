import Link from "next/link";

// TODO: list saved decisions from Supabase (decisions + outcomes +
// world_watch_checks) once auth is wired. RLS: owner-only reads.
export default function MemoryPage() {
  return (
    <div className="mx-auto max-w-2xl pt-6">
      <h1 className="font-serif text-4xl tracking-tight">Memory</h1>
      <p className="mt-3 text-fog">
        Saved decisions, check-back dates, world-watch history and outcomes will
        live here. Thiink remembers how your decisions turn out, so its advice
        gets better for <em>you</em> over time.
      </p>
      <Link href="/decision/new" className="mt-6 inline-block rounded-full bg-duo px-6 py-3 font-medium text-ink">
        Bring a decision
      </Link>
    </div>
  );
}
