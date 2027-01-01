import { readFileSync } from "node:fs";
const data = readFileSync("src/content/companies.ts", "utf8");
const fail = (m) => { console.error("check:companies", m); process.exit(1); };
const companies = [...data.matchAll(/"slug": "([a-z]+)"/g)].map((m) => m[1]);
if (companies.length < 12) fail(`only ${companies.length} companies`);
const ids = [...data.matchAll(/"id": "([a-z]+-\d+)"/g)].map((m) => m[1]);
if (ids.length < 40) fail(`only ${ids.length} questions`);
if (new Set(ids).size !== ids.length) fail("duplicate question ids");
for (const slug of companies) {
  const n = ids.filter((i) => i.startsWith(slug + "-")).length;
  if (n < 3) fail(`${slug} has ${n} questions`);
}
for (const banned of ["leetcode.com", "glassdoor", "Codeforces for ML", "guaranteed job", "job guarantee\""])
  if (data.toLowerCase().includes(banned.toLowerCase())) fail(`banned string ${banned}`);
for (const f of ["src/app/companies/page.tsx", "src/app/companies/[company]/page.tsx", "src/app/companies/question/[id]/page.tsx"])
  readFileSync(f, "utf8");
const nav = readFileSync("src/content/site.ts", "utf8");
if (!nav.includes('"/companies/"')) fail("nav missing Companies");
console.log(`check:companies ok — ${companies.length} companies, ${ids.length} questions`);
