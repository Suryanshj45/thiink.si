import { readFileSync } from "node:fs";
const data = readFileSync("src/content/companies.ts", "utf8");
const fail = (m) => { console.error("check:companies", m); process.exit(1); };
const companies = [...data.matchAll(/"slug": "([a-z]+)"/g)].map((m) => m[1]);
if (companies.length !== 16) fail(`expected 16 companies, got ${companies.length}`);
const ids = [...data.matchAll(/"id": "([a-z]+-\d+)"/g)].map((m) => m[1]);
if (ids.length < 192) fail(`only ${ids.length} questions`);
if (new Set(ids).size !== ids.length) fail("duplicate question ids");
for (const slug of companies) {
  const n = ids.filter((i) => i.startsWith(slug + "-")).length;
  if (n < 12) fail(`${slug} has ${n} questions`);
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
if(!mark.includes("not company logos")) fail("monogram-not-logo disclaimer missing");
for(const slug of companies) if(!mark.includes(slug+":")) fail(`monogram missing for ${slug}`);
const explorer=readFileSync("src/components/companies/Explorer.tsx","utf8");
for(const needle of ["PAGE_SIZE","Previous page","Next page","aria-current","Page {current} of {totalPages}","searchParams.set(\"page\""])
 if(!explorer.includes(needle)) fail(`pagination missing ${needle}`);
if(explorer.includes("Show more")) fail("show-more pagination returned");
if(/https?:\/\/[^"']+\.(png|svg|jpg|jpeg|webp)/i.test(data+mark)) fail("hotlinked logo/image URL");
const nav = readFileSync("src/content/site.ts", "utf8");
if (!nav.includes('"/companies/"')) fail("nav missing Companies");
console.log(`check:companies ok — ${companies.length} companies, ${ids.length} questions`);
