// Guard: landing tells one story at cinematic scale — research company
// ultimate, Arena training ground, honest baseline, no notebook clutter.
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
let fail = 0;
const must = [
  ["src/app/page.tsx", "QuestionBeat"],
  ["src/app/page.tsx", "ProductDemo"],
  ["src/app/page.tsx", "BaselineBeat"],
  ["src/app/page.tsx", "Honesty"],
  ["src/app/page.tsx", "Faq"],
  ["src/components/landing/Story.tsx", "6,257"],
  ["src/components/landing/Story.tsx", "No AI-proof claims"],
  ["src/components/landing/ProductDemo.tsx", "sealed problems stay sealed"],
  ["src/components/Meaning.tsx", "iπ"],
  ["src/app/globals.css", ".display-hero"],
  ["src/app/globals.css", ".landing-edge"],
];
for (const [p, s] of must) if (!read(p).includes(s)) { console.error(`MISSING ${p}: ${s}`); fail++; }
for (const banned of ["DailyPuzzle", "SIClock", "Letters", "Formats", "Ticker"])
  if (read("src/app/page.tsx").includes(banned)) { console.error(`notebook section back on landing: ${banned}`); fail++; }
if (fail) process.exit(1);
console.log("landing-redesign guard ok");
