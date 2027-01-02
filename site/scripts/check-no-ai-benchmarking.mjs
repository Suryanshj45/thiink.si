// AI benchmarking was removed from thiink's product framing on
// 2027-01-02 (Suryansh: Codeforces doesn't benchmark against AI; the
// Arena is a training ground). Ban the claims returning on any public
// or setter/admin surface. Companies question content is exempt: ML
// interview questions legitimately discuss model baselines/benchmarks.
// DB identifiers (gauntlet columns/RPCs, retired Round Zero history)
// are exempt; visible copy is not.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const srcRoot = new URL("../src", import.meta.url).pathname;
const banned = [
  "Break the AI",
  "AI baseline",
  "AI-only baseline",
  "published baseline",
  "6,257",
  "6257",
  "6256.8",
  "AI-proof",
  "speed-to-baseline",
  "Speed-to-baseline",
  "Machine only",
  "machine baseline",
  "uplift over",
  "beat the baseline",
  "match the machine",
  "Match the machine",
  "model gauntlet",
  "Model gauntlet",
  "gauntlet survivor",
  "survives the gauntlet",
  "survive the model gauntlet",
  "beat every model",
  "every model fails",
  "beat the machines",
  "out-thought the machine",
];
// The display-title override must name the old DB title to replace it.
const exempt = new Map([["lib/rounds.ts", ["Break the AI"]]]);

let failed = false;
function walk(dir) {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) walk(path);
    else if (/\.(tsx?|css)$/.test(name)) {
      const rel = path.slice(srcRoot.length + 1);
      if (rel === "content/companies.ts") continue;
      const text = readFileSync(path, "utf8");
      for (const bad of banned) {
        if (exempt.get(rel)?.includes(bad)) continue;
        if (text.includes(bad)) {
          console.error(`FAIL ${rel}: AI-benchmarking claim returned: ${bad}`);
          failed = true;
        }
      }
    }
  }
}
walk(srcRoot);

// Round 1 reframed as training opener, scoring preserved.
const arena = readFileSync(join(srcRoot, "app/arena/page.tsx"), "utf8");
for (const needle of ["Foundations of Judgment", "7 January 2027", "9,500"]) {
  if (!arena.includes(needle)) { console.error(`FAIL arena missing ${needle}`); failed = true; }
}
const migration = readFileSync(new URL("../../supabase/migrations/0007_remove_ai_benchmarking_gate.sql", import.meta.url), "utf8");
if (!migration.includes("pr.status <> 'active'")) { console.error("FAIL migration 0007 gate"); failed = true; }

if (failed) process.exit(1);
console.log("no-ai-benchmarking checks pass");
