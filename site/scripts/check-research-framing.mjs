// Guard: thiink.si is a research company for the superintelligence era;
// the Arena is its community training ground — not an e-learning identity.
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const must = [
  ["src/content/site.ts", "research company working on the problems of the superintelligence era"],
  ["src/content/site.ts", "https://www.linkedin.com/company/thiink-si/"],
  ["src/components/Hero.tsx", "research company working on the problems of the superintelligence"],
  ["src/components/Hero.tsx", "Arena is how we build the community"],
  ["src/components/Footer.tsx", "research company working on the problems of the superintelligence era"],
  ["src/app/manifesto/page.tsx", "Our ultimate work is research"],
  ["src/app/manifesto/page.tsx", "not the whole company"],
  ["src/app/arena/page.tsx", "community training ground of a research company"],
];
let fail = 0;
for (const [p, s] of must) if (!read(p).includes(s)) { console.error(`MISSING ${p}: ${s}`); fail++; }
const surfaces = ["src/content/site.ts","src/components/Hero.tsx","src/components/Footer.tsx","src/app/manifesto/page.tsx","src/app/arena/page.tsx","src/app/layout.tsx"];
for (const p of surfaces) {
  const t = read(p).toLowerCase();
  for (const banned of ["e-learning", "elearning", "online courses", "codeforces for ml"])
    if (t.includes(banned)) { console.error(`BANNED ${p}: ${banned}`); fail++; }
}
if (fail) process.exit(1);
console.log("research-framing guard ok");
