import { readFileSync } from "node:fs";
const read=(p)=>readFileSync(new URL(`../${p}`,import.meta.url),"utf8");
const checks=[
 ["src/content/site.ts","Codeforces for ML"],
 ["src/components/Hero.tsx","for ML"],
 ["src/components/MLCurriculum.tsx","L0"],
 ["src/components/MLCurriculum.tsx","L9"],
 ["src/components/MLCurriculum.tsx","Product companies"],
 ["src/components/MLCurriculum.tsx","No job guarantee"],
 ["src/app/arena/page.tsx","The ML ladder: L0–L9"],
 ["src/app/manifesto/page.tsx","Codeforces for ML"],
 ["src/app/signup/page.tsx","topic-mastery"],
 ["src/app/page.tsx","MLCurriculum"],
];
let fail=0;
for(const [p,needle] of checks){ if(!read(p).includes(needle)){console.error(`missing ${needle} in ${p}`);fail++;} }
const banned=["Train the intelligence","human-judgment profile","Codeforces for the age of superintelligence"];
for(const p of ["src/components/Hero.tsx","src/app/signup/page.tsx","src/app/manifesto/page.tsx"]){
 for(const b of banned) if(read(p).includes(b)){console.error(`banned ${b} in ${p}`);fail++;}
}
if(fail) process.exit(1);
console.log("codeforces-for-ml guard pass");
