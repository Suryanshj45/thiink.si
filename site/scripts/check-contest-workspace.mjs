// Regression guard: contest pages must stay a wide workspace, not a narrow
// centred card. Fails if the 1600px shell, three-column grid, keyboard
// switching or full-width statement regress.
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const checks = [
  ["src/components/arena/ArenaShell.tsx", "max-w-[1600px]"],
  ["src/components/arena/ArenaNav.tsx", 'variant === "bar"'],
  ["src/components/arena/ContestWorkspace.tsx", "xl:grid-cols-[216px_minmax(0,880px)_288px]"],
  ["src/components/arena/ContestWorkspace.tsx", "useProblemKeys"],
  ["src/components/arena/ContestWorkspace.tsx", "Organizer preview"],
  ["src/app/round/solve/SolveRoom.tsx", "WorkspaceGrid"],
  ["src/app/round/solve/SolveRoom.tsx", "SubmitPanel"],
  ["src/app/round/RoundView.tsx", "WorkspaceGrid"],
  ["src/app/round/solve/page.tsx", 'width="workspace"'],
  ["src/app/round/page.tsx", 'width="workspace"'],
];
let failed = false;
for (const [file, needle] of checks) {
  if (!read(file).includes(needle)) { console.error(`MISSING ${needle} in ${file}`); failed = true; }
}
for (const file of ["src/components/arena/ProblemStatement.tsx", "src/components/arena/ProblemView.tsx"]) {
  if (read(file).includes("74ch")) { console.error(`NARROW STATEMENT (74ch) back in ${file}`); failed = true; }
}
if (failed) process.exit(1);
console.log("contest-workspace guard ok");
