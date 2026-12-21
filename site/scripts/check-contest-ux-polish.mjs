// Regression guard: contest UX polish — one status language, progress strip,
// timer urgency, baseline bar, submit feedback, copyable mono blocks,
// skeleton/empty states, reduced-motion. Fails if any regress.
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const checks = [
  ["src/components/arena/ContestWorkspace.tsx", "StatusBadge"],
  ["src/components/arena/ContestWorkspace.tsx", "ProgressStrip"],
  ["src/components/arena/ContestWorkspace.tsx", "clockTone"],
  ["src/components/arena/ContestWorkspace.tsx", "6,257 / 7,500"],
  ["src/components/arena/ProblemView.tsx", "StatusBadge"],
  ["src/components/arena/ProblemStatement.tsx", "CopyBlock"],
  ["src/components/arena/ProblemStatement.tsx", "sticky left-0"],
  ["src/app/round/solve/SolveRoom.tsx", "{answer.length}/200"],
  ["src/app/round/solve/SolveRoom.tsx", "Last submission"],
  ["src/app/round/solve/SolveRoom.tsx", "Provisional verdict"],
  ["src/app/round/solve/SolveRoom.tsx", "ProgressStrip"],
  ["src/components/arena/StandingsTable.tsx", "Skeleton"],
  ["src/components/arena/form.tsx", "export function Skeleton"],
  ["src/app/globals.css", "prefers-reduced-motion"],
  ["src/app/globals.css", ".contest-scroll"],
];
let failed = false;
for (const [file, needle] of checks) {
  if (!read(file).includes(needle)) { console.error(`MISSING ${needle} in ${file}`); failed = true; }
}
if (failed) process.exit(1);
console.log("contest-ux-polish guard ok");
