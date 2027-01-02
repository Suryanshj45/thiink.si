// Auth-state guard: signed-in users must never see "Create account".
// Static marketing CTAs go through AuthCta; Nav is session-aware; a
// route error boundary must exist so a client throw / stale chunk
// never replaces the site with Next's bare crash screen.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const src = new URL("../src/", import.meta.url).pathname;
const failures = [];
const read = (p) => readFileSync(join(src, p), "utf8");

// Files allowed to link to /signup directly: the auth flow itself and
// session-gated surfaces that only render it when signed out.
const ALLOWED = new Set([
  "components/AuthCta.tsx",
  "components/Nav.tsx", // session-gated below
  "components/arena/ArenaNav.tsx", // signed_out branch only
  "app/signin/SignInForm.tsx",
  "app/signup/SignUpForm.tsx",
  "app/auth/callback/CallbackHandler.tsx",
  "app/round/RoundView.tsx", // signed_out branch only
  "app/round/solve/SolveRoom.tsx", // signed_out branch only
  "app/arena/ArenaHome.tsx", // !signedIn gated empty state
]);

function walk(dir, prefix = "") {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    const rel = prefix ? `${prefix}/${name}` : name;
    if (statSync(path).isDirectory()) walk(path, rel);
    else if (name.endsWith(".tsx")) {
      const text = readFileSync(path, "utf8");
      if (/href=.*\/signup/.test(text) && !ALLOWED.has(rel)) {
        failures.push(`${rel}: direct /signup link outside AuthCta (signed-in users would see it)`);
      }
      if (/Create account|Join free/.test(text) && !ALLOWED.has(rel) && !text.includes("AuthCta")) {
        failures.push(`${rel}: signup CTA copy without AuthCta`);
      }
    }
  }
}
walk(src);

const nav = read("components/Nav.tsx");
if (!nav.includes("useSession") || !nav.includes("signedIn")) failures.push("Nav is not session-aware");
const cta = read("components/AuthCta.tsx");
for (const needle of ["signed_out", "Choose your handle", "Organizer console", "Enter the Arena"]) {
  if (!cta.includes(needle)) failures.push(`AuthCta missing state: ${needle}`);
}
try {
  const err = read("app/error.tsx");
  if (!err.includes("ChunkLoadError") || !err.includes("reset")) failures.push("error.tsx missing chunk recovery");
} catch {
  failures.push("app/error.tsx missing — client throws become the bare crash screen");
}
const solve = read("app/round/solve/SolveRoom.tsx");
if (!solve.includes("asArray")) failures.push("SolveRoom does not guard RPC list shapes");

if (failures.length) {
  console.error("check-auth-states FAILED:\n" + failures.map((f) => ` - ${f}`).join("\n"));
  process.exit(1);
}
console.log("check-auth-states ok");
