import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Arena rules",
  description: "How thiink.si Arena rounds work: classic no-AI rounds, AI-allowed research rounds, confidentiality, and fair play.",
  alternates: { canonical: `${site.url}/rules/` },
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

export default function RulesPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-6 pb-24 pt-36 outline-none sm:pt-44">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">thiink.si Arena</p>
        <h1 className="mt-5 font-serif text-6xl leading-[1.02] tracking-tight sm:text-7xl">Arena rules</h1>
        <p className="mt-6 text-lg leading-relaxed text-fog text-pretty">
          thiink.si is where human and machine minds meet. The Arena trains the human intelligence AI can&apos;t
          fake. Rounds come in two kinds, and each round states which kind it is before you register.
        </p>

        <div className="mt-12">
          <Block title="Two kinds of rounds">
            <ul className="space-y-2">
              <li>
                <strong>Classic rounds (no AI).</strong> Solve with your own mind: no AI assistants, no outside help,
                no searching for answers. Instant verdicts; wrong tries cost penalty minutes. Round Zero, described
                below, is a classic round.
              </li>
              <li>
                <strong>AI-allowed research rounds.</strong> AI tools are allowed — the skill being trained is human
                judgment with AI, measured against a published AI-only baseline. Declare the models and tools you
                used in a decision log (required for top-10 eligibility). Submissions are scored offline by a
                published checker after the window closes, so in-platform verdicts and standings are provisional and
                your last submission per problem counts. Top finishers may be asked to explain and adapt a submission
                in a live defence.
              </li>
            </ul>
            <p>
              In both kinds: one account per person, no colluding or copying another participant&apos;s work, and no
              leaking problems or secret scoring material before results are published.
            </p>
          </Block>

          <Block title="Round Zero: who can take part">
            <p>
              Round Zero is invite-only, for people aged 18 or over. You need an invitation from the organiser and a
              thiink.si arena account with a claimed handle. Please use personal accounts and devices only, and check
              your employer&apos;s moonlighting and IP policy before taking part — your problems must be yours to
              share.
            </p>
          </Block>

          <Block title="How it works">
            <p>
              About 10 setters each write up to 3 original problems. The organiser tests every problem against at least
              3 top AI models, 3 tries each. Problems that every model fails (&ldquo;survivors&rdquo;) go to 3 human
              checkers each, who try to solve them within 2 hours, without AI. A survivor solved by at least one
              checker is &ldquo;validated&rdquo;. We publish the results, with setter credit, whatever the outcome.
            </p>
          </Block>

          <Block title="Setter duties">
            <ul className="space-y-2">
              <li>
                Problems must be <strong>original</strong> — not copied or lightly reworded from a book, contest, paper
                or website — and not posted anywhere public.
              </li>
              <li>
                One <strong>exact answer</strong>: an integer, exact fraction, closed-form expression, a number with a
                stated tolerance, or the exact output of a short program.
              </li>
              <li>
                <strong>Self-contained and unambiguous.</strong> Everything needed is in the statement; no internet
                lookups, private data or images. Winning through ambiguity doesn&apos;t count.
              </li>
              <li>
                <strong>Human-solvable in 2 hours</strong> with pen, paper, a calculator, and code written without AI
                help. No trivia, opinions, recent events, trick wording, or anything harmful or unsafe.
              </li>
              <li>Include a full reference solution so the answer can be verified.</li>
              <li>
                You may test drafts on AI models while writing; turn off &ldquo;use my data to train models&rdquo; in
                every AI app you use, or use API access where inputs aren&apos;t used for training.
              </li>
              <li>
                Submit privately through the setter desk by the deadline. Keep problems confidential until results are
                published. You keep credit for your problems.
              </li>
            </ul>
          </Block>

          <Block title="Checker duties">
            <ul className="space-y-2">
              <li>2 hours per problem, in one sitting, timed by the platform.</li>
              <li>
                <strong>Allowed:</strong> pen and paper, a calculator, and code you write yourself.
              </li>
              <li>
                <strong>Not allowed:</strong> any AI assistant (chatbots, AI code completion), asking other people, or
                searching for the problem online.
              </li>
              <li>
                Submit your answer — or &ldquo;no answer&rdquo;, which is a useful result too — before time runs out.
                Don&apos;t discuss problems with anyone until results are out.
              </li>
            </ul>
          </Block>

          <Block title="Confidentiality">
            <p>
              Problems, answers and solutions are secret until results are published. Answers are stored separately
              and never shown to checkers or other setters. Don&apos;t share, post or hint at any problem you set or
              check. If you believe a problem or answer has leaked, tell the organiser at{" "}
              <a href={`mailto:${site.contact}`}>{site.contact}</a> straight away.
            </p>
          </Block>

          <Block title="Fair play">
            <p>
              Round Zero runs on trust, backed by platform records (attempt timing and fair-play signals). Using AI
              where the rules forbid it, colluding, or leaking problems will remove you from the round and from future
              invitations. The organiser may ask a checker to screen-record a session.
            </p>
          </Block>

          <Block title="Prizes and credit">
            <p>
              Round Zero has no prizes and no entry fee. Setters are credited by handle when results are published,
              unless you ask us to use your name. Taking part doesn&apos;t create any employment or payment
              relationship.
            </p>
          </Block>

          <Block title="Organiser decisions">
            <p>
              The organiser decides whether a problem is valid, whether a model or human answer counts as correct
              (generously, for models: right value in the wrong format still counts), and the final go / rerun / kill
              call against thresholds fixed before the round. Decisions are final for Round Zero, but if we got
              something wrong, email <a href={`mailto:${site.contact}`}>{site.contact}</a> and we&apos;ll look again.
              The organiser may pause, extend or cancel the round if something breaks; participants will be told
              promptly.
            </p>
            <p>
              How we handle your data is covered by the <Link href="/privacy/">privacy policy</Link>.
            </p>
            <p>Two minds. One future. May the better mind win — fairly.</p>
          </Block>
        </div>
      </main>
      <Footer />
    </>
  );
}
