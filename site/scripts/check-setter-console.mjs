import { readFileSync } from "node:fs";

const read = (p) => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");
const migration = read("../supabase/migrations/0006_setter_console_phase1.sql");
const consoleUi = read("src/components/arena/admin/SetterConsole.tsx");

const checks = [
  ["migration schedule", migration, [
    "registration_opens_at", "editorial_publishes_at", "results_publishes_at",
    "auto_phase boolean not null default false", "admin_update_schedule",
    "admin_apply_auto_phase", "apply_due_auto_phases", "derived_phase",
  ]],
  ["migration editorial/announcements", migration, [
    "create table public.editorials", "create table public.announcements",
    "admin_upsert_editorial", "get_editorials", "admin_upsert_announcement",
    "get_announcements", "spoiler",
  ]],
  ["migration grading/clone/preflight/audit", migration, [
    "create table public.grading_scores", "admin_list_participants", "admin_set_grade",
    "admin_clone_round", "admin_round_preflight", "create table public.audit_log",
    "is_upsolve", "not s.is_upsolve",
  ]],
  ["console ui", consoleUi, [
    "admin_update_schedule", "admin_upsert_editorial", "admin_upsert_announcement",
    "admin_list_participants", "admin_set_grade", "admin_clone_round",
    "admin_round_preflight", "Export CSV", "Couldn&apos;t load setter tools", "window.confirm", "editingAnnouncement",
    "admin_list_decision_logs", "admin_list_audit",
  ]],
  ["admin wiring", read("src/app/admin/round/AdminRound.tsx"), ["SetterConsole"]],
  ["round page", read("src/app/round/RoundView.tsx"), ["Announcements", "editorialPath"]],
  ["editorial page", read("src/app/round/editorial/EditorialView.tsx"), ["get_editorials", "Spoiler gate", "Upsolve"]],
  ["solve upsolve", read("src/app/round/solve/SolveRoom.tsx"), ["upsolve_accepted", "get_editorials", "Announcements"]],
  ["migration 0009 bug bash", read("../supabase/migrations/0009_bug_bash.sql"), [
    "pg_advisory_xact_lock", "problems_not_ready", "round_problems_ready",
    "r.phase not in ('solving', 'finished')",
  ]],
];
let failed = false;
for (const [name, text, needles] of checks) {
  for (const n of needles) {
    if (!text.includes(n)) { console.error(`FAIL ${name}: missing ${n}`); failed = true; }
  }
}
// Safety rails that must never regress.
for (const [name, text, bad] of [
  ["auto-phase must default off", migration, "auto_phase boolean not null default true"],
  ["console must not read secrets", consoleUi, "problem_secrets"],
  ["editorial page must not read secrets", read("src/app/round/editorial/EditorialView.tsx"), "problem_secrets"],
]) {
  if (text.includes(bad)) { console.error(`FAIL ${name}: found ${bad}`); failed = true; }
}
if (failed) process.exit(1);
console.log("setter console checks pass");
