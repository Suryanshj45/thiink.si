import { Reveal } from "./Reveal";
import { Section } from "./Section";

const pillars = [
  {
    glyph: "i",
    glyphClass: "text-human [text-shadow:0_0_40px_rgb(255_181_71/0.6)]",
    title: "The human i",
    body: "Judgment, taste, courage, values. The things worth protecting as machines get smarter.",
  },
  {
    glyph: "i",
    glyphClass: "text-machine [text-shadow:0_0_40px_rgb(94_231_255/0.6)]",
    title: "The machine i",
    body: "Speed, scale, memory, tireless reasoning. The things worth understanding and harnessing.",
  },
  {
    glyph: ".si",
    glyphClass: "text-duo",
    title: "SuperIntelligence",
    body: "Where the two meet and go beyond. Also “sí”: a yes to what comes next, on human terms.",
  },
];

export function Meaning() {
  return (
    <Section
      id="name"
      index="02"
      label="Why two i's"
      title={
        <>
          One i is you. One i is the machine.{" "}
          <span className="text-fog">Everything interesting happens where they meet.</span>
        </>
      }
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 120}>
            <article className="group relative h-full overflow-hidden rounded-3xl border border-white/8 bg-white/[0.02] p-8 transition hover:border-white/15 hover:bg-white/[0.035]">
              <div aria-hidden="true">
                <span className={`inline-block font-serif text-8xl leading-none ${p.glyphClass}`}>{p.glyph}</span>
              </div>
              <h3 className="mt-8 text-xl font-medium">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-fog">{p.body}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
