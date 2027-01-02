import { readFileSync } from "node:fs";
const data = readFileSync("src/content/companies.ts", "utf8");
const fail = (m) => { console.error("check:companies", m); process.exit(1); };
const companies = [...data.matchAll(/"slug": "([a-z]+)"/g)].map((m) => m[1]);
if (companies.length !== 16) fail(`expected 16 companies, got ${companies.length}`);
const ids = [...data.matchAll(/"id": "([a-z]+-\d+)"/g)].map((m) => m[1]);
if (ids.length < 480) fail(`only ${ids.length} questions`);
if (new Set(ids).size !== ids.length) fail("duplicate question ids");
for (const slug of companies) {
  const n = ids.filter((i) => i.startsWith(slug + "-")).length;
  if (n < 24) fail(`${slug} has ${n} questions`);
}
const titles=[...data.matchAll(/"title": "([^"]+)"/g)].map(m=>m[1]);
if(new Set(titles).size!==titles.length) fail("duplicate titles");
for(const d of ["Easy","Medium","Hard"]) if(!data.includes(`"difficulty": "${d}"`)) fail(`missing ${d}`);
for(const t of ["Case","System design","Fundamentals","ML coding","SQL"]) if(!data.includes(`"type": "${t}"`)) fail(`missing type ${t}`);
for(const r of ["ML Engineer","Data Scientist","Applied Scientist","Research Engineer","AI Engineer"]) if(!data.includes(`"role": "${r}"`)) fail(`missing role ${r}`);
const hints=[...data.matchAll(/"hints": \[/g)].length, eds=[...data.matchAll(/"editorial": "/g)].length, follows=[...data.matchAll(/"followups": \[/g)].length;
if(hints!==ids.length||eds!==ids.length||follows!==ids.length) fail(`hints/editorial/followups ${hints}/${eds}/${follows} != ${ids.length}`);
for (const banned of ["leetcode.com", "glassdoor", "Codeforces for ML", "guaranteed job", "job guarantee\""])
  if (data.toLowerCase().includes(banned.toLowerCase())) fail(`banned string ${banned}`);
for (const f of ["src/app/companies/page.tsx", "src/app/companies/[company]/page.tsx", "src/app/companies/question/[id]/page.tsx"])
  readFileSync(f, "utf8");
const mark=readFileSync("src/components/companies/CompanyMark.tsx","utf8");
if(!mark.includes("not affiliated with, sponsored by, or endorsed by")) fail("trademark disclaimer missing");
if(!mark.includes("not company logos")) fail("wordmark-not-logo disclaimer missing");
for(const slug of companies) if(!mark.includes(slug+":")) fail(`wordmark missing for ${slug}`);
const explorer=readFileSync("src/components/companies/Explorer.tsx","utf8");
for(const needle of ["PAGE_SIZE","Previous page","Next page","aria-current","Page {current} of {totalPages}","searchParams.set(\"page\""])
 if(!explorer.includes(needle)) fail(`pagination missing ${needle}`);
if(explorer.includes("Show more")) fail("show-more pagination returned");
if(/https?:\/\/[^"']+\.(png|svg|jpg|jpeg|webp)/i.test(data+mark)) fail("hotlinked logo/image URL");
// QA gate: no templated generic hints/followups, no gradient initials tiles
for (const generic of ["Name the metric, the constraint and the failure mode", "End with evaluation: offline check", "half the time and a simpler baseline"])
  if (data.includes(generic)) fail(`templated generic text returned: ${generic}`);
if (mark.includes("linear-gradient") || mark.includes("initials")) fail("gradient initials tiles returned");
const prompts=[...data.matchAll(/"prompt": "((?:[^"\\]|\\.)*)"/g)].map(m=>m[1]);
const editorials=[...data.matchAll(/"editorial": "((?:[^"\\]|\\.)*)"/g)].map(m=>m[1]);
if (prompts.length!==ids.length || editorials.length!==ids.length) fail("prompt/editorial count mismatch");
if (prompts.some(p=>p.length<80)) fail("prompt under 80 chars");
if (editorials.some(e=>e.length<120)) fail("editorial under 120 chars");
// Theme alignment: Companies must speak the sitewide grammar.
const index = readFileSync("src/app/companies/page.tsx", "utf8");
const companyPage = readFileSync("src/app/companies/[company]/page.tsx", "utf8");
const questionPage = readFileSync("src/app/companies/question/[id]/page.tsx", "utf8");
for (const [name, src, needles] of [
  ["index", index, ["PageHero", "Reveal", "CountUp", "display-2", "paper paper-sheet", "mini-toc"]],
  ["company", companyPage, ["PageHero", "Reveal", "display-2", "editorial-blocks"]],
  ["question", questionPage, ["PageHero", 'tone="medium"', "paper mount-fade"]],
]) for (const needle of needles) if (!src.includes(needle)) fail(`theme: ${name} missing ${needle}`);
if (!explorer.includes("Clear")) fail("theme: explorer clear-filters missing");
for (const needle of ["FilterSelect", 'aria-haspopup="listbox"', 'role="listbox"', 'role="option"', "aria-activedescendant", "filter-menu-right"])
  if (!explorer.includes(needle)) fail(`dropdowns: explorer missing ${needle}`);
if (explorer.includes("<select")) fail("dropdowns: native select returned to explorer");
for (const needle of ["LoopVisual", "loop-beat", "company-card", "Analytics"]) if (!index.includes(needle)) fail(`polish: index missing ${needle}`);
if (index.includes("loop-hero.") || index.includes("loop-hero-data") || index.includes("loopHero")) fail("polish: photoreal loop hero must not return; SVG LoopVisual is the chosen hero");
if (!companyPage.includes("signal-sheet")) fail("polish: company signal sheet missing");
if (!questionPage.includes("answer-scaffold")) fail("polish: answer scaffold missing");
const practice = readFileSync("src/components/companies/Practice.tsx", "utf8");
for (const needle of ["timer-ring", "hint-ladder"]) if (!practice.includes(needle)) fail(`polish: practice missing ${needle}`);
const nav = readFileSync("src/content/site.ts", "utf8");
if (!nav.includes('"/companies/"')) fail("nav missing Companies");
console.log(`check:companies ok — ${companies.length} companies, ${ids.length} questions`);

// Fix-all gaps: facets, sync, mock loop, analytics, migration present (not applied by guard)
for (const needle of ["facet(", "matches(q,k)"]) if (!explorer.includes(needle)) fail(`facets missing ${needle}`);
const progress = readFileSync("src/lib/company-progress.ts", "utf8");
for (const needle of ["company_progress", "syncProgress", "pushGrade"]) if (!progress.includes(needle)) fail(`sync missing ${needle}`);
readFileSync("src/app/companies/mock/page.tsx", "utf8");
const mock = readFileSync("src/components/companies/MockLoop.tsx", "utf8");
for (const needle of ["Bar raiser", "Finish turn"]) if (!mock.includes(needle)) fail(`mock loop missing ${needle}`);
const analytics = readFileSync("src/components/companies/Analytics.tsx", "utf8");
for (const needle of ["Where you stand", "weakest"]) if (!analytics.includes(needle)) fail(`analytics missing ${needle}`);
const migration = readFileSync("../supabase/migrations/0008_company_progress.sql", "utf8");
if (!migration.includes("enable row level security") || !migration.includes("auth.uid()")) fail("0008 RLS missing");

// Serving + stateful LLD enrichment (2027-01-02): original adaptations of
// public interview patterns; source caveat must stay, verbatim copy banned.
for (const needle of ["Dynamic-Batching Deadline","Continuous Batching","KV Cache","Backpressure","Task manager with deadlines","Token-bucket rate limiter","poster-tagged Anthropic, unverified verbatim"])
 if (!data.includes(needle)) fail(`serving/lld enrichment missing ${needle}`);

// Explorer declutter (2027-01-02): progressive filters, bottom-only compact
// pagination, quiet single-line row metadata — clutter must not return.
for (const needle of ["More filters", "explorer-more-filters", "aria-expanded={showMore}"])
  if (!explorer.includes(needle)) fail(`declutter: explorer missing ${needle}`);
for (const banned of ["Question pages, top", "chip chip-", "difficulty-dot", "question-index", "original adaptations · page", "reported patterns, paraphrased"])
  if (explorer.includes(banned)) fail(`declutter: clutter returned: ${banned}`);
if ((explorer.match(/<Pagination/g) || []).length !== 1) fail("declutter: pagination must render once (bottom only)");
