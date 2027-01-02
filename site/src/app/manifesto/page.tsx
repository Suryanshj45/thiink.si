import type { Metadata } from "next";
import { AuthCta } from "@/components/AuthCta";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { site } from "@/content/site";

const description =
  "Why thiink.si exists: a research company working on the problems of the superintelligence era. The Arena is our community training ground — critical thinking aligned to ML concepts and the core mathematics beneath them: probability, statistics, proof, real analysis, abstract algebra, applied to real work.";

export const metadata: Metadata = {
  title: "Manifesto",
  description,
  alternates: { canonical: `${site.url}/manifesto/` },
  openGraph: {
    type: "article",
    url: `${site.url}/manifesto/`,
    siteName: site.name,
    title: `Manifesto · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Manifesto · ${site.name}`,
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

const roundOneTasks: Array<[string, string, string]> = [
  ["A. Counterexample — The Helpful Refund Agent", "500", "Break an invariant"],
  ["B. Eval case design — Eighty Cases, Pick Twelve", "1000", "Choose revealing cases"],
  ["C. Verifier gaming — Pass the Verifier, Break the Intent", "1500", "Find the loophole"],
  ["D. Spec audit — Thirty-Two Clauses", "2000", "Find the lying clauses"],
  ["E. Failure classification — Name That Failure", "2500", "Classify the failures"],
];

export default function ManifestoPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell pb-24 pt-14 outline-none sm:pt-20">
        <PageHero eyebrow="Manifesto" title="Why thiink.si exists" lead="thiink.si is a research company working on the problems of the superintelligence era. The Arena is how we build the community — and the critical thinking — that work will need." />
        <div className="prose-measure">

        <div className="mt-12 space-y-4 text-lg leading-relaxed text-fog [&_strong]:text-snow">
          <p>
            I was a Codeforces user in college. It built my problem-solving skill more than any course did — because
            the problems were hard, the rating was honest, and the community set the bar.
          </p>
          <p className="font-serif text-2xl italic text-snow">Then AI learned to solve those problems.</p>
          <p>
            The world is progressing with enormous velocity toward superintelligence, the future of AI.
            Our ultimate work is research on the problems that era creates: how humans judge, verify
            and direct machines far more capable than us; how we evaluate them honestly; and the machine
            learning and core mathematics beneath it all — probability and statistics, proof, real
            analysis, abstract algebra, linear algebra, optimisation. That research needs a community
            of people who can actually think this way. So we are building one.
          </p>
          <p>
            Companies test exactly this: derive it, implement it from scratch, debug the model, choose the
            metric, defend the tradeoff. Our rounds imitate realistic company interview decisions — product companies, AI labs
            and startups — with a DSA bridge problem, because ML interviews still test DSA. No job guarantees:
            measurable skill and interview readiness, earned in public.
          </p>
          <p>
            <strong>The Arena is that community training ground</strong> — not the whole company, but where the community forms and the thinking gets trained, measured and proved in public. Rounds are AI-allowed and declared, because
            ML work in companies is AI-assisted. Like Codeforces for algorithms, the Arena is a training
            ground: hard problems, honest rating, teaching editorials. You compete on score, rating, topic mastery, your decision log,
            and defending your reasoning live — interview practice built in.
          </p>
          <p>
            The first 10 rounds are set by us. Then the community sets. If the rating ever means something to
            employers, it will be because it was earned in public, problem by problem.
          </p>
        </div>

        <nav aria-label="On this page" className="mini-toc mt-10"><a href="#what-we-train-ml-concepts-on-a-core-maths-spine">What we train</a><a href="#how-a-round-trains-you">How a round trains you</a><a href="#round-1-foundations-of-judgment">Round 1</a></nav>
        <div className="editorial-blocks mt-4">
          <Block title="What we train: ML concepts on a core-maths spine">
            <ul className="space-y-2">
              <li><strong>L0–L1 Foundations</strong> — probability, statistics, proof, linear algebra, gradients, convexity.</li>
              <li><strong>L2–L5 Classical ML</strong> — regression, classification, metrics, trees, boosting, SVM, clustering, PCA.</li>
              <li><strong>L6–L7 Deep learning</strong> — backprop from scratch, real-analysis bounds, symmetry and equivariance, CNNs, attention, transformers.</li>
              <li><strong>L8–L9 Applied &amp; research</strong> — NLP, vision, recommenders, experimentation, MLOps, evals, paper implementation.</li>
              <li><strong>Every round</strong> — derive, implement, debug, experiment, design tradeoff; editorial teaches the concept and its interview angle.</li>
            </ul>
          </Block>

          <Block title="How a round trains you">
            <p>
              The Arena is a training ground, not a benchmark. Problems are set to teach: one concept,
              one realistic situation, one creative twist. AI tools are allowed and declared, because
              that is how ML work happens — what we score is your judgment in directing and checking them.
            </p>
            <p>
              Round 1, <strong>Foundations of Judgment</strong>, opens the ladder with five tasks worth
              7,500 points, plus 1,000 for your decision log and 1,000 for live defence:
            </p>
            <div className="overflow-x-auto">
              <table className="data-table w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-[0.08em] text-fog">
                    <th className="py-2 pr-4 font-normal">Task</th>
                    <th className="py-2 pr-4 font-normal">Points</th>
                    <th className="py-2 font-normal">Trains</th>
                  </tr>
                </thead>
                <tbody>
                  {roundOneTasks.map(([task, points, trains]) => (
                    <tr key={task} className="border-b border-white/5">
                      <td className="py-2 pr-4 text-snow">{task}</td>
                      <td className="py-2 pr-4">{points}</td>
                      <td className="py-2">{trains}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="py-2 pr-4 font-medium text-snow">Tasks total</td>
                    <td className="py-2 pr-4">7500</td>
                    <td className="py-2 font-medium text-snow">+ decision log &amp; defence</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              After every round, an editorial teaches each concept in detail and upsolve stays open —
              the point is that you leave better than you entered.
            </p>
          </Block>

          <Block title="Round 1: Foundations of Judgment">
            <p>
              The founding round is a <strong>training opener</strong> before the ML ladder — judgment foundations
              first, and not a job promise. From ML-1 (Probability &amp; Bayes) we climb L0–L9 fortnightly. Five eval-design tasks: break a refund agent with a counterexample, pick eval
              cases that expose failures, game a verifier, find the lying clauses in a spec, classify AI failures.
            </p>
            <p>
              Registration opens <strong>Thursday 7 January 2027 (IST)</strong>. Creating an account and claiming a
              handle before then is not registration — you register for the round separately once registration
              opens. Solve window:{" "}
              <strong>Saturday 9 January 10:00 IST → Monday 11 January 10:00 IST</strong> — about four hours of work
              across the weekend. AI tools allowed and expected; top finishers defend their reasoning live. Read the{" "}
              <Link href="/rules/">Arena rules</Link> before you register.
            </p>
          </Block>
        </div>

        <Reveal><div className="card card-hover mt-12 p-8">
          <p className="font-serif text-3xl leading-tight tracking-tight">
            Critical thinking for the superintelligence era.
            <br />
            <span className="italic text-fog">Climb the ML and core-maths ladder — and learn exactly where you stand.</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/arena/"
              className="btn btn-primary text-sm"
            >
              Enter the Arena
            </Link>
            <AuthCta signedOutLabel="Create an account" signedInLabel="Companies" signedInHref="/companies/" className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-snow transition hover:border-white/40" />
          </div>
          <p className="mt-8 font-serif text-xl italic text-fog">— Suryansh, founder</p>
        </div></Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
