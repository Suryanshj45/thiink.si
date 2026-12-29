// Guard: landing tells one story at cinematic scale — research company
// ultimate, Arena training ground, honest baseline, no notebook clutter.
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
let fail = 0;
const must = [
  ["src/components/Hero.tsx", "beat-2"],
  ["src/app/page.tsx", "ProductDemo"],
  ["src/app/page.tsx", "BaselineBeat"],
  ["src/app/page.tsx", "Honesty"],
  ["src/app/page.tsx", "Faq"],
  ["src/components/landing/Story.tsx", "CountUp"],
  ["src/components/landing/Story.tsx", "No AI-proof claims"],
  ["src/components/landing/ProductDemo.tsx", "sealed problems stay sealed"],
  ["src/components/landing/Motion.tsx", "iπ"],
  ["src/app/globals.css", ".display-hero"],
  ["src/app/globals.css", ".landing-edge"],
  ["src/components/Hero.tsx", "HeroObject"],
  ["src/components/landing/HeroObject.tsx", "prefers-reduced-motion"],
  ["src/components/landing/HeroObject.tsx", "IntersectionObserver"],
  ["src/components/landing/HeroObject.tsx", "e^iπ = −1"],
  ["src/app/globals.css", ".depth-card"],
  ["src/components/landing/ProductDemo.tsx", "onTilt"],
  // v3: hero silence + material object
  ["src/components/Hero.tsx", "Scroll"],
  ["src/components/Hero.tsx", "hero-grain"],
  ["src/app/globals.css", ".hero-grain"],
  // v8: plane of light — hairline rings, light traces, no toy object
  ["src/components/landing/HeroObject.tsx", "hairline"],
  ["src/components/landing/HeroObject.tsx", "light trace"],
  ["src/components/landing/HeroObjectGL.tsx", "light trace"],
  ["src/components/landing/HeroObjectGL.tsx", "spiral"],
  // v4: scroll-film motion
  ["src/components/Hero.tsx", "hero-scene"],
  ["src/components/Hero.tsx", "beat-3"],
  ["src/components/Hero.tsx", "inert"],
  ["src/components/landing/HeroObject.tsx", "explode"],
  ["src/components/landing/Motion.tsx", "SplitWords"],
  ["src/components/landing/Motion.tsx", "CountUp"],
  ["src/components/landing/Motion.tsx", "EquationDraw"],
  ["src/components/landing/ProductDemo.tsx", "demo-progress"],
  ["src/components/landing/LadderFaq.tsx", "faq-body"],
  ["src/app/globals.css", ".hero-scene"],
  ["src/app/globals.css", ".split-word"],
  ["src/app/globals.css", "prefers-reduced-motion"],
  // v6: remaining gaps — WebGL material, ladder drum, honesty scene
  ["src/components/landing/HeroObject.tsx", "HeroObjectGL"],
  ["src/components/landing/HeroObjectGL.tsx", "refract"],
  ["src/components/landing/HeroObjectGL.tsx", "webglcontextlost"],
  ["src/components/landing/HeroObjectGL.tsx", "prefers-reduced-motion"],
  ["src/components/landing/LadderFaq.tsx", "ladder-drum"],
  ["src/components/landing/LadderFaq.tsx", "ladder-fallback"],
  ["src/components/landing/Story.tsx", "honesty-scene"],
  ["src/components/landing/useScrollScene.ts", "prefers-reduced-motion"],
  ["src/app/globals.css", ".ladder-face"],
  ["src/app/globals.css", ".honesty-scene"],
  // v9 final: Suryansh picked B complex-plane torus; static import, LCP
  ["src/components/Hero.tsx", "HeroObjectPhoto"],
  ["src/components/landing/HeroObjectPhoto.tsx", "mix-blend-screen"],
  ["src/components/landing/HeroObjectPhoto.tsx", "prefers-reduced-motion"],
  ["src/components/landing/HeroObjectPhoto.tsx", "heroB"],
  ["src/components/landing/HeroObjectPhoto.tsx", "heroBSmall"],
  ["src/components/landing/HeroObjectPhoto.tsx", 'fetchPriority="high"'],
  ["src/components/landing/HeroObjectPhoto.tsx", 'data-hero-photo="b"'],
  ["src/app/globals.css", ".hero-photo-img"],
];
for (const [p, s] of must) if (!read(p).includes(s)) { console.error(`MISSING ${p}: ${s}`); fail++; }
// v3: the hero stays silent — no pill, proof strip, caption or grid.
for (const banned of ["grid-lines", "animate-pulse-dot"])
  if (read("src/components/Hero.tsx").includes(banned)) { console.error(`hero clutter back: ${banned}`); fail++; }
for (const banned of ["DailyPuzzle", "SIClock", "Letters", "Formats", "Ticker"])
  if (read("src/app/page.tsx").includes(banned)) { console.error(`notebook section back on landing: ${banned}`); fail++; }

// v8: the old instrument must not return — no bands, barrel or blocks.
for (const f of ["src/components/landing/HeroObject.tsx", "src/components/landing/HeroObjectGL.tsx"])
  for (const banned of ["monolith", "sdRoundBox", "BANDS"])
    if (read(f).includes(banned)) { console.error(`toy hero object back in ${f}: ${banned}`); fail++; }
// v9 final: A/C options and the preview switch must not return.
for (const banned of ["heroA", "heroC", "URLSearchParams", "?hero="])
  if (read("src/components/landing/HeroObjectPhoto.tsx").includes(banned)) { console.error(`hero option/switch back: ${banned}`); fail++; }
if (fail) process.exit(1);
console.log("landing-redesign guard ok");
