// Regression guard: calm readable contest workspace. Statement type stays
// large, centre measure stays 880px inside the wide shell, and the clutter
// removed for readability (progress strip, gradient baseline) stays gone.
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const checks = [
  ["src/components/arena/ProblemStatement.tsx", "max-w-[880px] text-[1.0625rem] leading-[1.8]"],
  ["src/components/arena/ContestWorkspace.tsx", "xl:grid-cols-[216px_minmax(0,880px)_288px]"],
  ["src/components/arena/ContestWorkspace.tsx", "Scoring &amp; decision log"],
  ["src/app/round/solve/SolveRoom.tsx", "<details"],
];
let failed = false;
for (const [file, needle] of checks) {
  if (!read(file).includes(needle)) { console.error(`MISSING ${needle} in ${file}`); failed = true; }
}
for (const file of ["src/components/arena/ContestWorkspace.tsx", "src/app/round/solve/SolveRoom.tsx", "src/components/arena/ProblemView.tsx"]) {
  if (read(file).includes("ProgressStrip")) { console.error(`CLUTTER BACK: ProgressStrip in ${file}`); failed = true; }
}
if (read("src/components/arena/ContestWorkspace.tsx").includes("bg-gradient-to-r from-human")) {
  console.error("CLUTTER BACK: gradient baseline bar"); failed = true;
}
if (failed) process.exit(1);
console.log("contest-readability guard ok");
