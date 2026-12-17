export default function AboutPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-5 pt-6">
      <h1 className="font-serif text-4xl tracking-tight">About Thiink</h1>
      <p className="text-fog">
        Thiink is a personal decision superintelligence. One i is you. One i is
        the machine. Everything interesting happens where they meet.
      </p>
      <p className="text-fog">
        You bring a consequential decision. A council of four minds — Researcher,
        Sceptic, Simulator, and You in 5 Years — researches it with cited
        sources, argues about it, and returns a decision brief with a
        recommendation, honest confidence, dissent, risks, and next actions.
        Thiink then remembers the decision, watches the world for material
        changes, and follows up on the outcome.
      </p>
      <h2 className="font-serif text-2xl">MVP scope</h2>
      <ul className="list-disc space-y-1 pl-5 text-fog">
        <li>Structured decision intake and templates</li>
        <li>Four-mind council with live research and citations</li>
        <li>Decision brief with shareable summary (private context excluded by default)</li>
        <li>Saved decisions, world-watch checks, outcome follow-up</li>
        <li>Invite-only beta</li>
      </ul>
      <p className="text-sm text-fog">
        Prototype. Not financial, medical or legal advice. Private details are
        kept out of research queries.
      </p>
    </div>
  );
}
