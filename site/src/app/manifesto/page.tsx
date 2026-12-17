import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";

const description =
  "Why thiink.si exists: Codeforces trained a generation to solve problems machines couldn't. AI learned to solve them. This is the training ground for the human intelligence that remains.";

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
      <h2 className="font-serif text-3xl tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-fog [&_a]:text-snow [&_a]:underline [&_a]:underline-offset-4 [&_li]:ml-5 [&_li]:list-disc [&_strong]:text-snow">
        {children}
      </div>
    </section>
  );
}

const baseline: Array<[string, string, string]> = [
  ["A. Counterexample — The Helpful Refund Agent", "500", "475"],
  ["B. Eval case design — Fifty Cases, Pick Eight", "1000", "951"],
  ["C. Verifier gaming — Pass the Verifier, Break the Intent", "1500", "900*"],
  ["D. Spec audit — Three Clauses Are Lying", "2000", "1430"],
  ["E. Failure classification — Name That Failure", "2500", "2500"],
];

export default function ManifestoPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-6 pb-24 pt-36 outline-none sm:pt-44">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">Manifesto</p>
        <h1 className="mt-5 font-serif text-6xl leading-[1.02] tracking-tight sm:text-7xl">
          Why thiink.si exists
        </h1>
        <p className="mt-6 text-lg leading-relaxed text-fog text-pretty">
          Codeforces for the age of superintelligence — train and prove the human intelligence AI can&apos;t yet do.
        </p>

        <div className="mt-12 space-y-4 text-lg leading-relaxed text-fog [&_strong]:text-snow">
          <p>
            I was a Codeforces user in college. It built my problem-solving skill more than any course did — because
            the problems were hard, the rating was honest, and the community set the bar.
          </p>
          <p className="font-serif text-2xl italic text-snow">Then AI learned to solve those problems.</p>
          <p>
            That doesn&apos;t make problem-solving obsolete. It moves it. The problems that matter now are the ones AI
            still fumbles: formulating the right problem, designing evals that actually catch failures, debugging
            output that looks right and isn&apos;t, auditing a spec for the clause that&apos;s lying, deciding under
            ambiguity when there&apos;s no exact answer.
          </p>
          <p>
            Companies already pay for that judgment. But there&apos;s no training ground for it — no Codeforces for
            human intelligence.
          </p>
          <p>
            <strong>thiink.si Arena is that training ground.</strong> Rounds are AI-allowed, because that&apos;s the
            real world. We publish an AI-only baseline for every round, honestly, even when it&apos;s embarrassingly
            high. You compete on score, on speed, on your decision log, and on defending your reasoning live.
          </p>
          <p>
            The first 10 rounds are set by us. Then the community sets. If the rating ever means something to
            employers, it will be because it was earned in public, against a baseline nobody hid.
          </p>
        </div>

        <div className="mt-12">
          <Block title="What we train">
            <ul className="space-y-2">
              <li><strong>Problem formulation and research taste</strong> — asking the right question before solving the wrong one well.</li>
              <li><strong>Eval and verifier design</strong> — building tests that catch real failures and can&apos;t be gamed.</li>
              <li><strong>Debugging plausible-but-wrong AI output</strong> — verification instinct when the answer looks right.</li>
              <li><strong>Experimental design with messy data</strong> — causal thinking when the data won&apos;t sit still.</li>
              <li><strong>Ambiguous tradeoffs</strong> — product and customer judgment with no exact answer.</li>
              <li><strong>Long-horizon invention</strong> — creating under novel constraints, over hours not seconds.</li>
              <li><strong>Spec and counterexample audit</strong> — finding the clause that&apos;s lying, and proving it.</li>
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
                  <tr className="border-b border-white/10 font-mono text-xs uppercase tracking-wider text-fog">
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
                    <td className="py-2 font-medium text-snow">6257 (83%)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm">* Automatic component; the rest is a plausibility rubric judged after the round.</p>
          </Block>

          <Block title="Round 1: Break the AI">
            <p>
              The founding round is a <strong>calibration and training round</strong>, not proof that humans beat AI
              and not a job promise. Five eval-design tasks: break a refund agent with a counterexample, pick eval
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

        <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8">
          <p className="font-serif text-3xl leading-tight tracking-tight">
            Two minds. One future.
            <br />
            <span className="italic text-fog">Come out-thiink the machine — or learn exactly where you stand.</span>
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/arena/"
              className="rounded-full bg-snow px-5 py-2.5 text-sm font-medium text-ink transition hover:bg-white"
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
      </main>
      <Footer />
    </>
  );
}
