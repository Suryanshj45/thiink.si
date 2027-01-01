import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const checks = [
  ["decision log form", read("src/components/arena/DecisionLogForm.tsx"), ["upsert_decision_log", "top-10 eligibility", "24 hours"]],
  ["solve room wires log", read("src/app/round/solve/SolveRoom.tsx"), ["DecisionLogForm", "round.ai_allowed"]],
  ["migration 0005", read("../supabase/migrations/0005_decision_logs_and_source.sql"), ["decision_logs", "owner or admin", "p_source", "admin_list_decision_logs"]],
  ["rules round 1", read("src/app/rules/page.tsx"), ["Round 1: Foundations of Judgment", "Round Zero is retired", "9 January"]],
  ["static arena block", read("src/app/arena/page.tsx"), ["StaticRoundOne", "Five tasks", "Questions", "7 January 2027"]],
  ["source capture", read("src/lib/source.ts"), ["utm_source", "localStorage"]],
];
let failed = false;
for (const [name, text, needles] of checks) {
  for (const n of needles) {
    if (!text.includes(n)) { console.error(`FAIL ${name}: missing ${n}`); failed = true; }
  }
}
const stale = read("src/app/signup/page.tsx") + read("src/app/manifesto/page.tsx") + read("src/app/rules/page.tsx");
for (const bad of ["Set problems that beat AI", "Fifty Cases, Pick Eight", "Setter duties", "Checker duties"]) {
  if (stale.includes(bad)) { console.error(`FAIL stale copy: ${bad}`); failed = true; }
}
if (failed) process.exit(1);
console.log("must-fix jan7 checks pass");
