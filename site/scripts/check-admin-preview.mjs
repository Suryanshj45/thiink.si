// Regression guard: admin preview must render for signed-in admins on draft
// rounds, and AI-allowed rounds must not carry classic "humans only" copy.
import { readFileSync } from "node:fs";
const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const checks = [
  ["src/app/round/RoundView.tsx", "session.profile?.is_admin"],
  ["src/app/round/RoundView.tsx", "adminPreview ? ("],
  ["src/app/round/RoundView.tsx", "Organizer preview"],
  ["src/components/arena/RoundTimeline.tsx", "round.ai_allowed"],
  ["src/components/arena/RoundTimeline.tsx", "AI tools allowed"],
  ["src/components/arena/RoundTimeline.tsx", "Opens when this round is announced"],
  ["src/app/round/standings/StandingsView.tsx", "round.ai_allowed"],
];
let failed = false;
for (const [file, needle] of checks) {
  if (!read(file).includes(needle)) { console.error(`MISSING ${needle} in ${file}`); failed = true; }
}
if (failed) process.exit(1);
console.log("admin-preview guard ok");
