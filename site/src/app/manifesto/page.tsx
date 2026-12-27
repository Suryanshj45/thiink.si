import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";

const description =
  "Why thiink.si exists: Codeforces taught DSA through rated contests. thiink.si is Codeforces for ML — learn machine learning basics to advanced through creative rated rounds, teaching editorials and topic mastery, built to crack ML roles.";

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
    site: site.handle,
    creator: site.handle,
    title: `Manifesto · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
};

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/8 py-8">
      <h2 className="text-2xl font-semibold tracking-tight text-snow">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-fog [&_a]:text-snow [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-snow">
        {children}
      </div>
    </section>
  );
}

const baseline: Array<[string, string, string]> = [
  ["A. Counterexample — The Helpful Refund Agent", "500", "475.2"],
  ["B. Eval case design — Eighty Cases, Pick Twelve", "1000", "951.2"],
  ["C. Verifier gaming — Pass the Verifier, Break the Intent", "1500", "900*"],
  ["D. Spec audit — Thirty-Two Clauses", "2000", "1430.4"],
  ["E. Failure classification — Name That Failure", "2500", "2500"],
];

export default function ManifestoPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell pb-24 pt-14 outline-none sm:pt-20">
        <div className="prose-measure"><p className="eyebrow">Manifesto</p>
        <h1 className="display-1 mt-5">
          Why thiink.si exists
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-fog text-pretty">
          Codeforces for ML — learn machine learning the contest way, and prove it against an honest AI baseline.
        </p>

        <div className="mt-12 space-y-4 text-lg leading-relaxed text-fog [&_strong]:text-snow">
          <p>
            I was a Codeforces user in college. It built my problem-solving skill more than any course did — because
            the problems were hard, the rating was honest, and the community set the bar.
          </p>
          <p className="font-serif text-2xl italic text-snow">Then AI learned to solve those problems.</p>
          <p>
            Courses teach ML passively; Kaggle teaches leaderboard tricks. Nobody owns the Codeforces loop for
            machine learning: rated rounds, a concept ladder, editorials that teach, upsolve, topic mastery.
            So we are building it — probability and linear algebra to regression, trees, neural networks,
            transformers, evals and research, creative problems first, concepts hidden in scenarios.
          </p>
          <p>
            Companies test exactly this: derive it, implement it from scratch, debug the model, choose the
            metric, defend the tradeoff. Our rounds are company-cracking focused — product companies, AI labs
            and startups — with a DSA bridge problem, because ML interviews still test DSA. No job guarantees:
            measurable skill and interview readiness, earned in public.
          </p>
          <p>
            <strong>thiink.si Arena is that training ground.</strong> Rounds are AI-allowed and declared, because
            ML work in companies is AI-assisted. We publish an AI-only baseline for every round, honestly, even
            when it&apos;s embarrassingly high. You compete on score, rating, topic mastery, your decision log,
            and defending your reasoning live — interview practice built in.
          </p>
          <p>
            The first 10 rounds are set by us. Then the community sets. If the rating ever means something to
            employers, it will be because it was earned in public, against a baseline nobody hid.
          </p>
        </div>

        <div className="mt-12">
          <Block title="What we train: ML, basics to advanced">
            <ul className="space-y-2">
              <li><strong>L0–L1 Foundations</strong> — probability, Bayes, linear algebra, gradients, convexity.</li>
              <li><strong>L2–L5 Classical ML</strong> — regression, classification, metrics, trees, boosting, SVM, clustering, PCA.</li>
              <li><strong>L6–L7 Deep learning</strong> — backprop from scratch, CNNs, attention, transformers.</li>
              <li><strong>L8–L9 Applied &amp; research</strong> — NLP, vision, recommenders, experimentation, MLOps, evals, paper implementation.</li>
              <li><strong>Every round</strong> — derive, implement, debug, experiment, design tradeoff; editorial teaches the concept and its interview angle.</li>
            </ul>
          </Block>

          <Block title="Honest about the baseline">
            <p>
              We don&apos;t claim our problems are &ldquo;AI-proof&rdquo;. Our own gauntlets proved the opposite:
              exact-answer problems fell to a tools-on AI again and again. So we publish the number.
            </p>
            <p>
              For Round 1, after two hardening rounds, the AI-only baseline is{" "}
              <strong>6257 / 7500 (83%)</strong> — median of 3 blind tries per task, statements only, tools and code
              allowed, scored by sealed checkers, one model family. Most humans won&apos;t beat that in Round 1.
              That&apos;s the point of calibration: your score, your decision log, and your defence are the signal.
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-semibold uppercase tracking-[0.08em] text-fog">
                    <th className="py-2 pr-4 font-normal">Task</th>
                    <th className="py-2 pr-4 font-normal">Points</th>
                    <th className="py-2 font-normal">AI baseline</th>
                  </tr>
                </thead>
                <tbody>
                  {baseline.map(([task, points, score]) => (
                    <tr key={task} className="border-b border-white/5">
                      <td className="py-2 pr-4 text-snow">{task}</td>
                      <td className="py-2 pr-4">{points}</td>
                      <td className="py-2">{score}</td>
                    </tr>
                  ))}
                  <tr>
                    <td className="py-2 pr-4 font-medium text-snow">Total</td>
                    <td className="py-2 pr-4">7500</td>
                    <td className="py-2 font-medium text-snow">6256.8 (≈6257, 83%)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">
              * Automatic component; the rest is a plausibility rubric judged after the round. Row scores are
              medians shown to one decimal; they sum to 6256.8, which rounds to the 6257 headline.
            </p>
          </Block>

          <Block title="Round 1: Break the AI">
            <p>
              The founding round is a <strong>calibration opener</strong> before the ML ladder, not proof that humans beat AI
              and not a job promise. From ML-1 (Probability &amp; Bayes) we climb L0–L9 fortnightly. Five eval-design tasks: break a refund agent with a counterexample, pick eval
              cases that expose failures, game a verifier, find the lying clauses in a spec, classify AI failures.
            </p>
            <p>
              Registration opens <strong>Thursday 7 January 2027</strong>. Solve window:{" "}
              <strong>Saturday 9 January 10:00 IST → Monday 11 January 10:00 IST</strong> — about four hours of work
              across the weekend. AI tools allowed and expected; top finishers defend their reasoning live. Read the{" "}
              <Link href="/rules/">Arena rules</Link> before you register.
            </p>
          </Block>
        </div>

        <div className="card mt-12 p-8">
          <p className="font-serif text-3xl leading-tight tracking-tight">
            Codeforces for ML.
            <br />
            <span className="italic text-fog">Climb the ML ladder — and learn exactly where you stand.</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/arena/"
              className="btn btn-primary text-sm"
            >
              Enter the Arena
            </Link>
            <Link
              href="/signup/"
              className="rounded-full border border-white/15 px-5 py-2.5 text-sm font-medium text-snow transition hover:border-white/40"
            >
              Create an account
            </Link>
          </div>
          <p className="mt-8 font-serif text-xl italic text-fog">— Suryansh, founder</p>
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
