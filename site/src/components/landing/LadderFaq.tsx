import { Reveal } from "../Reveal";

type Row = readonly [string, string, string];
type Track = readonly [string, string];

export function Ladder({
  curriculum,
  companyTracks,
}: {
  curriculum: readonly Row[];
  companyTracks: readonly Track[];
}) {
  return (
    <section id="curriculum" className="paper scroll-mt-20 py-24 sm:py-36">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow !text-[#6b6e66]">ML + core maths curriculum</p>
          <h2 className="display-section mt-6 max-w-5xl">
            All of ML, and the maths under it.{" "}
            <span className="text-[#6b6e66]">One interesting problem at a time.</span>
          </h2>
          <p className="lead-lg paper-muted mt-7 max-w-3xl">
            Like Codeforces teaches DSA through problems, the Arena teaches ML concepts and
            core mathematics through application: derive and prove, implement from scratch,
            debug the model, design the experiment, defend the tradeoff. Round 1 calibrates
            you first; from ML-1, Probability &amp; Bayes, we climb.
          </p>
        </Reveal>

        <Reveal>
          <ol className="mt-14 border-t border-black/15">
            {curriculum.map(([level, title, body]) => (
              <li
                key={level}
                className="group grid items-baseline gap-1 border-b border-black/15 py-5 transition hover:bg-black/[0.03] sm:grid-cols-[5rem_1fr_1.2fr] sm:gap-6 sm:px-3"
              >
                <span className="font-mono text-sm font-semibold text-[#b35a1e]">{level}</span>
                <span className="font-serif text-3xl leading-tight">{title}</span>
                <span className="paper-muted leading-relaxed">{body}</span>
              </li>
            ))}
          </ol>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {companyTracks.map(([title, body]) => (
              <article key={title} className="border-t-2 border-black/70 pt-5">
                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="paper-muted mt-2 leading-relaxed">{body}</p>
              </article>
            ))}
          </div>
          <p className="paper-muted mt-12 max-w-3xl leading-relaxed">
            No job guarantee and no &ldquo;AI-proof&rdquo; claims — measurable ML skill, topic
            mastery and interview readiness, earned in public, fortnightly.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const faqs: [string, string][] = [
  [
    "Who is this for?",
    "College students who want to master machine learning and the core mathematics beneath it — probability, statistics, proof, real analysis, abstract algebra — through problems, not lectures. If you loved the feeling of solving on Codeforces, this is built for you.",
  ],
  [
    "Is AI allowed?",
    "Yes, openly and declared. Round 1 publishes an AI-only baseline of 6,257 / 7,500 (83%) so you know exactly what the machine scored. You are scored on tasks, your decision log and a live defence — judgment, not prompt secrecy.",
  ],
  [
    "When is Round 1?",
    "Registration opens 7 January 2027. Solving runs 9 January 10:00 IST to 11 January 10:00 IST. Defence and scoring follow, with final standings and the editorial on 15 January. It is free.",
  ],
  [
    "What happens after Round 1?",
    "ML-1, Probability & Bayes, opens the L0–L9 ladder: linear algebra, regression, classification, trees, classical ML, neural networks, transformers, applied ML, then production and research. Every round ends with an editorial that teaches the concept in detail, plus upsolve.",
  ],
  [
    "Will this get me a job?",
    "We will not promise that. Problems imitate realistic company interview decisions and the live defence is genuine interview practice, but no rating here is proven to predict job performance. What we can promise is measurable skill, earned problem by problem.",
  ],
  [
    "What is thiink.si, ultimately?",
    "A research company working on the problems of the superintelligence era: how human intelligence grows, judges and creates alongside machines far more capable than us. The Arena is the community training ground for that work — not the destination.",
  ],
];

export function Faq() {
  return (
    <section id="faq" className="paper scroll-mt-20 py-24 sm:py-32">
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow !text-[#6b6e66]">Good to know</p>
          <h2 className="display-section mt-6">Questions, answered plainly.</h2>
        </Reveal>
        <Reveal>
          <div className="mt-12 border-t border-black/15">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-black/15">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-5 font-serif text-2xl leading-snug marker:hidden sm:text-3xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <span aria-hidden="true" className="shrink-0 text-3xl font-light text-[#b35a1e] transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="paper-muted max-w-3xl pb-7 text-lg leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
