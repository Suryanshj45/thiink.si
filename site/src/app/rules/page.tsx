import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

const description =
  "thiink.si Arena rules: Round 1 Break the AI (AI-allowed calibration round), scoring, decision log, live defence, fair play and appeals.";

export const metadata: Metadata = {
  title: "Arena rules",
  description,
  alternates: { canonical: `${site.url}/rules/` },
  openGraph: {
    type: "website",
    url: `${site.url}/rules/`,
    siteName: site.name,
    locale: "en_US",
    title: `Arena rules · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    site: site.handle,
    creator: site.handle,
    title: `Arena rules · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
};

function Block({ title, children }: { title: string; children: ReactNode }) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
  return (
    <section id={id} className="border-t border-white/8 py-8">
      <h2 className="text-2xl font-semibold tracking-tight text-snow">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-fog [&_a]:text-snow [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-snow">
        {children}
      </div>
    </section>
  );
}

export default function RulesPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell pb-24 pt-14 outline-none sm:pt-20">
        <PageHero
          eyebrow="thiink.si Arena"
          title="Arena rules"
          lead={<>The Arena trains the human intelligence AI can&apos;t fake. These rules cover the founding round, <strong className="text-snow">Round 1: Break the AI</strong>, and the two kinds of rounds we run. Each round states its kind before you register; where a round page and these rules differ, the round page wins for that round.</>}
        />
        <div className="prose-measure">

          <nav aria-label="On this page" className="mini-toc mt-10"><a href="#round-1-break-the-ai-the-founding-calibration-ro">Round 1</a><a href="#scoring-decision-log-and-live-defence">Scoring, decision log and live defence</a><a href="#fair-play">Fair play</a><a href="#two-kinds-of-rounds">Two kinds of rounds</a><a href="#round-zero-is-retired">Round Zero is retired</a></nav>
        <div className="editorial-blocks mt-4">
            <Block title="Round 1: Break the AI — the founding calibration round">
              <ul className="space-y-2">
                <li><strong>Registration</strong> opens Thursday 7 January 2027. You need a thiink.si account with a claimed handle, and you must be 18 or over.</li>
                <li><strong>Solve window:</strong> Saturday 9 January 10:00 IST → Monday 11 January 10:00 IST (48 hours, about four hours of focused work).</li>
                <li><strong>AI tools are allowed and expected.</strong> The skill being trained is human judgment with AI. Declare the models and tools you used in your decision log.</li>
                <li><strong>Five tasks, 7,500 points:</strong> counterexample, eval case design, verifier gaming, spec audit and failure classification.</li>
                <li><strong>Published AI baseline: 6,257 / 7,500 (83%)</strong> — median of 3 blind tries per task, statements only, tools and code allowed, one model family. We do not claim the problems are AI-proof; most humans will not beat the baseline in Round 1. That is the point of calibration.</li>
                <li>No entry fee and no cash prize. Recognition, per-task profile and editorial credit are the reward. This is not a job promise.</li>
              </ul>
            </Block>

            <Block title="Scoring, decision log and live defence">
              <ul className="space-y-2">
                <li><strong>Tasks — 7,500.</strong> Scored offline after the window closes by sealed checkers and rubrics. In-platform verdicts and standings are <strong>provisional</strong>: almost every submission shows &ldquo;wrong&rdquo; in the solve room. Your <strong>best</strong> submission per task counts for final scoring.</li>
                <li><strong>Decision log — 1,000, required for top-10 eligibility.</strong> Submitted in the solve room during the window and for 24 hours after it closes. Graded on problem formulation, AI-use transparency, verification and failure analysis (250 each).</li>
                <li><strong>Live defence — 1,000, top 10 only.</strong> A 20-minute call: explain your approach, adapt to a variant twist live, answer verification questions. No-show after two slot offers scores zero for the defence.</li>
                <li><strong>Speed-to-baseline</strong> is a badge and tiebreak only, never points.</li>
                <li>Graders for Round 1 are named: Suryansh (founder) and Muse (CTO). Rubric components are graded blind to handle where feasible and blind to each other&apos;s scores until both are in; we say this plainly because we also set the round.</li>
                <li>Final standings and an editorial are published after defences (target Friday 15 January 2027), with task-only standings, final standings and per-task profiles.</li>
                <li><strong>Appeals:</strong> email <a href={`mailto:${site.contact}`}>{site.contact}</a> within 48 hours of final standings. Checker appeals are re-run on the frozen export; rubric appeals get a written reason unless a process error occurred.</li>
              </ul>
            </Block>

            <Block title="Fair play">
              <ul className="space-y-2">
                <li>One account per person. No colluding, no copying another participant&apos;s work, no sharing submissions or solutions before results are published.</li>
                <li>AI use is allowed in AI-allowed rounds and must be declared in the decision log. Undisclosed human help is not allowed in any round.</li>
                <li>Problems and secret scoring material stay confidential until results are published. If you believe something has leaked, tell us at <a href={`mailto:${site.contact}`}>{site.contact}</a> straight away.</li>
                <li>Paste, copy and tab-switch events in the solve room are recorded as process evidence, as disclosed in the <Link href="/privacy/">privacy policy</Link>.</li>
                <li>Breaking these rules can remove you from the round and from future rounds. The organiser may pause, extend or cancel a round if something breaks; participants will be told promptly.</li>
              </ul>
            </Block>

            <Block title="Two kinds of rounds">
              <ul className="space-y-2">
                <li>
                  <strong>AI-allowed research rounds</strong> (like Round 1): AI tools allowed, decision log required,
                  offline scoring against a published AI-only baseline, live defence for top finishers.
                </li>
                <li>
                  <strong>Classic rounds (no AI):</strong> solve with your own mind — no AI assistants, no outside
                  help, no searching for answers. Instant verdicts; wrong tries cost penalty minutes. A classic
                  round states this clearly before registration.
                </li>
              </ul>
              <p>The first 10 rounds are set by Suryansh and Muse. Community setting opens only once the community and the format have earned it.</p>
            </Block>

            <Block title="Round Zero is retired">
              <p>
                An earlier plan — an invite-only &ldquo;Round Zero&rdquo; where community setters submitted classic
                problems for a model gauntlet and human checking — was superseded on 17 December 2026 by the
                founder-set first-10-rounds model above. Round Zero will not run, no invitations are outstanding,
                and setter/checker duties from that plan do not apply to Round 1. It is mentioned here only so old
                links and messages make sense.
              </p>
              <p>
                How we handle your data is covered by the <Link href="/privacy/">privacy policy</Link>.
              </p>
              <p>Two minds. One future. May the better mind win — fairly.</p>
            </Block>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
