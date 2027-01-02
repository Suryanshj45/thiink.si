import type { Metadata } from "next";
import Link from "next/link";
import { ArenaShell } from "@/components/arena/ArenaShell";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { primaryLinkClass, secondaryLinkClass } from "@/components/arena/form";
import { CompanyTracks, CurriculumList } from "@/components/MLCurriculum";
import { site } from "@/content/site";
import { ArenaHome } from "./ArenaHome";
import { AuthCta } from "@/components/AuthCta";

const description =
  "thiink.si Arena — the community training ground of a research company working on the superintelligence era: creative rated contests in ML and core mathematics for college students, realistic company decisions, teaching editorials and live defence. Round 1 Foundations of Judgment, registration 7 January 2027.";

export const metadata: Metadata = {
  title: "Arena",
  description,
  alternates: { canonical: `${site.url}/arena/` },
  openGraph: {
    type: "website",
    url: `${site.url}/arena/`,
    siteName: site.name,
    locale: "en_US",
    title: `Arena · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Arena · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
};

const TASKS = [
  ["A. Counterexample", "500", "Break a refund agent's invariants with a token sequence."],
  ["B. Eval case design", "1,000", "Pick the cases that expose real AI failures."],
  ["C. Verifier gaming", "1,500", "Pass the published verifier, break its intent."],
  ["D. Spec audit", "2,000", "Find the lying clauses in a 32-clause spec."],
  ["E. Failure classification", "2,500", "Label AI failure transcripts, controls included."],
] as const;

const FAQ = [
  ["Is AI allowed?", "Yes — AI tools are allowed and declared in your decision log, because ML work in companies is AI-assisted. What we train and score is your judgment: what you check, what you reject, and why."],
  ["What does Round 1 train?", "Judgment foundations: counterexamples, eval design, verifier gaming, spec audit and failure classification — the checking skills every later ML round builds on."],
  ["How much time does it take?", "About four hours of focused work inside the 48-hour window, plus a decision log."],
  ["How is it scored?", "Tasks 7,500 offline + decision log 1,000 (required for top-10 eligibility) + live defence 1,000 for the top 10. In-platform verdicts are provisional."],
  ["Is there a prize or a job at the end?", "No cash prize and no job guarantee. You get rating, topic mastery, editorial credit and an honest measure of ML skill and interview readiness."],
] as const;

/**
 * Static Round 1 block: server-rendered so the key facts, tasks and FAQ are
 * visible and indexable before any client data loads. ArenaHome below adds
 * live round state.
 */
function StaticRoundOne() {
  return (
    <section aria-labelledby="static-round1-heading" className="space-y-10 pb-16">
      <PageHero
        id="static-round1-heading"
        eyebrow="thiink.si Arena · Community training ground · Round 1 training opener"
        title="Foundations of Judgment"
        lead={<>
          The Arena is where thiink.si — a research company working on the problems of the
          superintelligence era — builds its community. Master ML concepts and the mathematics
          beneath them through creative rated problems built like realistic company decisions,
          each taught in detail by its editorial. Round 1 is the training
          opener: five tasks that build the judgment every later round needs. Registration opens <strong className="text-snow">Thursday 7 January 2027</strong>. Solving runs{" "}
          <strong className="text-snow">Saturday 9 January 10:00 IST → Monday 11 January 10:00 IST</strong>.
          AI tools allowed and declared. Scored on tasks, decision log and live defence — <strong className="text-snow">9,500 points</strong>.
        </>}
      >
        <div className="flex flex-wrap gap-3 pt-7">
          <AuthCta signedOutLabel="Create account for Round 1" signedInLabel="Open Round 1" signedInHref="/round/?id=2" className={primaryLinkClass} />
          <Link href="/manifesto/" className={secondaryLinkClass}>
            Why this round exists
          </Link>
          <Link href="/rules/" className={secondaryLinkClass}>
            Arena rules
          </Link>
        </div>
      </PageHero>

      <Reveal>
      <div className="grid gap-10 lg:grid-cols-2">
        <section aria-labelledby="tasks-heading">
          <h2 id="tasks-heading" className="text-2xl font-semibold tracking-tight text-snow">Five tasks</h2>
          <ul className="mt-4 divide-y divide-white/8 border-t border-white/10">
            {TASKS.map(([title, points, text]) => (
              <li key={title} className="row-hover flex items-baseline justify-between gap-4 rounded-lg py-3">
                <div>
                  <p className="font-medium text-snow">{title}</p>
                  <p className="mt-0.5 text-sm text-fog">{text}</p>
                </div>
                <span className="shrink-0 font-mono text-sm text-fog">{points}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-sm text-fog">Plus decision log 1,000 and live defence 1,000 — 9,500 total.</p>
        </section>

        <section aria-labelledby="faq-heading">
          <h2 id="faq-heading" className="text-2xl font-semibold tracking-tight text-snow">Questions</h2>
          <div className="mt-2 divide-y divide-white/8 border-t border-white/10">
            {FAQ.map(([q, a]) => (
              <details key={q} className="disclosure group">
                <summary className="cursor-pointer py-2 font-medium text-snow marker:hidden">{q}</summary>
                <p className="pb-4 text-sm leading-relaxed text-fog">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>

      </Reveal>

      <Reveal>
      <section aria-labelledby="curriculum-heading" className="space-y-6">
        <header className="max-w-3xl space-y-3">
          <h2 id="curriculum-heading" className="text-2xl font-semibold tracking-tight text-snow">The ladder: ML + core maths, L0–L9</h2>
          <p className="leading-relaxed text-fog">
            From ML-1 (Probability &amp; Bayes) we climb concept by concept — derive, implement from
            scratch, debug the model, design the experiment — fortnightly, with a teaching editorial
            after every round. Company tracks overlay the same ladder; no job guarantees, just
            measurable skill.
          </p>
        </header>
        <CurriculumList />
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-snow">Company tracks</h3>
          <div className="mt-6"><CompanyTracks /></div>
        </div>
      </section>
      </Reveal>
    </section>
  );
}

export default function ArenaPage() {
  return (
    <ArenaShell width="wide">
      <StaticRoundOne />
      <ArenaHome />
    </ArenaShell>
  );
}
