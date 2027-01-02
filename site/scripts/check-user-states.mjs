// User-state guard: private state must be viewer-keyed, dead-end CTAs
// must not return, destructive organizer actions need confirmation.
import { readFileSync } from "node:fs";
import { join } from "node:path";
const src = new URL("../src/", import.meta.url).pathname;
const read = (p) => readFileSync(join(src, p), "utf8");
const failures = [];
const need = (file, needles) => { const t = read(file); for (const n of needles) if (!t.includes(n)) failures.push(`${file} missing: ${n}`); };
const ban = (file, needles) => { const t = read(file); for (const n of needles) if (t.includes(n)) failures.push(`${file} must not contain: ${n}`); };
need("app/round/solve/SolveRoom.tsx", ["problems:${round.id}:${viewerKey}", "thiink-answer:", "viewerKey={myUserId"]);
need("components/arena/DecisionLogForm.tsx", ["decision-log:${roundId}:${viewerKey}", "thiink-decision-log:${roundId}:${viewerKey}", "blockedReason"]);
need("app/round/editorial/EditorialView.tsx", ["${id}:${viewer}", "Organizer preview", "publish_at"]);
need("app/round/set/SetterDesk.tsx", ["Problems in rated rounds are set by the organizers"]);
ban("app/round/set/SetterDesk.tsx", ["Register as a setter on the round page to submit problems.\"\n            :"]);
need("components/arena/admin/SetterConsole.tsx", ["window.confirm", "editingAnnouncement", "Couldn&apos;t load setter tools"]);
need("lib/company-progress.ts", ["owner"]);
need("components/companies/MockLoop.tsx", ["localStorage"]);
try { read("app/global-error.tsx"); } catch { failures.push("app/global-error.tsx missing"); }
if (failures.length) { console.error("check-user-states FAILED:\n" + failures.map(f=>" - "+f).join("\n")); process.exit(1); }
console.log("check-user-states ok");
