import { Reveal } from "./Reveal";
import { EquationDraw, SplitWords } from "./landing/Motion";

export function Meaning() {
  return (
    <section id="name" className="relative isolate scroll-mt-20 overflow-hidden py-20 sm:py-28">
      <span aria-hidden="true" className="iota-watermark parallax-drift pointer-events-none absolute -right-8 top-6 -z-10 text-[26rem] sm:text-[36rem]">ιι</span>
      <div className="landing-edge">
        <Reveal>
          <p className="eyebrow">Why two i&rsquo;s</p>
          <p
            className="display-loud depth-number mt-10 text-snow"
            aria-label="Euler's identity: e to the i pi plus one equals zero"
          >
            <EquationDraw />
          </p>
          <h2 className="display-section mt-10 max-w-5xl">
            <SplitWords parts={[{ text: "One i is you. One i is the machine." }, { text: "Everything interesting happens where they meet.", className: "text-fog" }]} />
          </h2>
          <div className="mt-14 grid gap-10 border-t border-white/10 pt-10 md:grid-cols-3">
            <article>
              <p className="font-serif text-6xl leading-none text-human" aria-hidden="true">i</p>
              <h3 className="mt-5 text-xl font-medium text-snow">The human i</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-fog">
                Judgment, taste, courage, values. The things worth protecting as machines get smarter.
              </p>
            </article>
            <article>
              <p className="font-serif text-6xl leading-none text-machine" aria-hidden="true">i</p>
              <h3 className="mt-5 text-xl font-medium text-snow">The machine i</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-fog">
                Speed, scale, memory, tireless reasoning. The things worth understanding and harnessing.
              </p>
            </article>
            <article>
              <p className="font-serif text-6xl leading-none" aria-hidden="true">
                <span className="text-duo">.si</span>
              </p>
              <h3 className="mt-5 text-xl font-medium text-snow">SuperIntelligence</h3>
              <p className="mt-2 max-w-sm leading-relaxed text-fog">
                Where the two meet and go beyond. Also &ldquo;sí&rdquo;: a yes to what comes next,
                on human terms. From i to iota, ι — the smallest letter, the largest question.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
