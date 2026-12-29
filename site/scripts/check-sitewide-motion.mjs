// Guard: v4 landing motion/material system is sitewide, restrained by
// surface — shared primitives on representative pages, reduced-motion
// collapse present, no pinned scroll scene outside the landing hero,
// identity framing intact (research company ultimate, Arena training
// ground; never "Codeforces for ML" / e-learning as identity).
import { readFileSync, readdirSync, statSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
let fail = 0;
const must = [
  // shared primitives, one source
  ["src/components/Motion.tsx", "SplitWords"],
  ["src/components/Motion.tsx", "prefers-reduced-motion"],
  ["src/components/landing/Motion.tsx", 'from "../Motion"'],
  ["src/components/PageHero.tsx", "page-hero-iota"],
  ["src/components/PageHero.tsx", 'tone === "work"'],
  // representative surfaces use the system
  ["src/app/arena/page.tsx", "PageHero"],
  ["src/app/manifesto/page.tsx", "PageHero"],
  ["src/app/rules/page.tsx", "mini-toc"],
  ["src/app/privacy/page.tsx", "editorial-blocks"],
  ["src/app/round/standings/StandingsView.tsx", 'tone="medium"'],
  ["src/app/not-found.tsx", "SplitWords"],
  ["src/components/arena/form.tsx", "auth-card"],
  ["src/components/arena/form.tsx", "field-input"],
  ["src/components/Nav.tsx", "site-nav"],
  ["src/components/arena/ArenaNav.tsx", "site-nav"],
  ["src/components/Footer.tsx", "site-footer"],
  ["src/components/arena/RoundTimeline.tsx", "timeline-step"],
  ["src/components/arena/StandingsTable.tsx", "data-table"],
  // CSS system + reduced-motion collapse
  ["src/app/globals.css", ".page-hero-title"],
  ["src/app/globals.css", ".card-hover"],
  ["src/app/globals.css", ".chip-live"],
  ["src/app/globals.css", ".mount-fade"],
  ["src/app/globals.css", ".disclosure > summary"],
  // identity intact
  ["src/app/arena/page.tsx", "research company working on the problems of the"],
  ["src/components/Footer.tsx", "community training ground"],
  // v5 reference-closeness: silent overlay nav on landing only,
  // demo verdict toggle, horizontal honesty rail, giant footer mark
  ["src/app/page.tsx", "<Nav overlay />"],
  ["src/components/Nav.tsx", "nav-overlay"],
  ["src/components/landing/ProductDemo.tsx", "demo-toggle"],
  ["src/components/landing/Story.tsx", "honesty-rail"],
  ["src/components/Footer.tsx", "footer-giant"],
  ["src/app/globals.css", ".honesty-rail"],
  // v7 final polish: mobile hero nav stays silent (Join hidden)
  ["src/app/globals.css", ".nav-overlay .btn-primary { display: none; }"],
];
for (const [p, s] of must)
  if (!read(p).includes(s)) { console.error(`MISSING ${p}: ${s}`); fail++; }

// Pinned scroll scene (hero-scene) belongs to the landing hero only.
const walk = (dir) =>
  readdirSync(new URL(`../${dir}`, import.meta.url)).flatMap((name) => {
    const rel = `${dir}/${name}`;
    return statSync(new URL(`../${rel}`, import.meta.url)).isDirectory() ? walk(rel) : [rel];
  });
for (const file of walk("src").filter((f) => f.endsWith(".tsx"))) {
  if (file === "src/components/Hero.tsx") continue;
  if (read(file).includes("hero-scene")) {
    console.error(`pinned scene outside landing: ${file}`); fail++;
  }
  if (/src\/app\/(round\/solve|round\/set|check|admin)\//.test(file) &&
      (read(file).includes("ladder-scene") || read(file).includes("honesty-scene") ||
       read(file).includes("useScrollScene"))) {
    console.error(`scroll scene on work surface: ${file}`); fail++;
  }
  // Work surfaces must not import scroll-reveal choreography.
  if (/src\/app\/(round\/solve|round\/set|check|admin)\//.test(file) && read(file).includes("SplitWords")) {
    console.error(`masked reveal on work surface: ${file}`); fail++;
  }
}
for (const banned of ["Codeforces for ML", "e-learning platform"])
  for (const file of walk("src/app").filter((f) => f.endsWith(".tsx")))
    if (read(file).includes(banned)) { console.error(`identity regression ${banned} in ${file}`); fail++; }

if (fail) process.exit(1);
console.log("sitewide-motion guard ok");
