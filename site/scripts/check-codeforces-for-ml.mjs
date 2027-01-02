import { readFileSync } from "node:fs";
const read=(p)=>readFileSync(new URL(`../${p}`,import.meta.url),"utf8");
const checks=[
 ["src/content/site.ts","Critical thinking for the superintelligence era"],
 ["src/content/site.ts","core mathematics"],
 ["src/components/Hero.tsx","superintelligence era"],
 ["src/content/site.ts","college students"],
 ["src/components/landing/LadderFaq.tsx","realistic company interview decisions"],
 ["src/components/MLCurriculum.tsx","L0"],
 ["src/components/MLCurriculum.tsx","L9"],
 ["src/components/MLCurriculum.tsx","Product companies"],
 ["src/components/MLCurriculum.tsx","No job guarantee"],
 ["src/components/MLCurriculum.tsx","core mathematics"],
 ["src/app/arena/page.tsx","The ladder: ML + core maths, L0–L9"],
 ["src/app/manifesto/page.tsx","superintelligence"],
 ["src/app/manifesto/page.tsx","real analysis"],
 ["src/app/manifesto/page.tsx","abstract algebra"],
 ["src/app/signup/page.tsx","topic-mastery"],
 ["src/app/page.tsx","MLCurriculum"],
];
let fail=0;
for(const [p,needle] of checks){ if(!read(p).includes(needle)){console.error(`missing ${needle} in ${p}`);fail++;} }
// "Codeforces for ML" is analogy only, never the identity/headline.
for(const p of ["src/content/site.ts","src/components/Hero.tsx","src/components/Footer.tsx","src/app/arena/page.tsx","src/app/manifesto/page.tsx","src/app/layout.tsx","src/app/og.png/route.tsx"]){
 if(read(p).toLowerCase().includes("codeforces for ml")){console.error(`identity phrase Codeforces for ML still in ${p}`);fail++;}
}
if(fail) process.exit(1);
console.log("vision guard pass");
