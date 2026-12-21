// Guard: one design system across marketing, app and contest surfaces.
import { readFileSync } from "node:fs";
let failed=false;
const read=f=>readFileSync(f,"utf8");
const need=(f,n)=>{if(!read(f).includes(n)){console.error(`MISSING ${n} in ${f}`);failed=true;}};
const ban=(f,n)=>{if(read(f).includes(n)){console.error(`REGRESSION ${n} in ${f}`);failed=true;}};
for(const n of ["--shell: 1280px","--shell-wide: 1600px","--prose: 760px",".btn-primary",".display-1",".eyebrow"]) need("src/app/globals.css",n);
for(const f of ["src/components/Nav.tsx","src/components/arena/ArenaNav.tsx"]) { need(f,"sticky"); ban(f,"rounded-full border border-white/10 bg-ink/60"); }
need("src/components/Footer.tsx","shell");
need("src/components/Section.tsx","shell");
for(const f of ["src/app/manifesto/page.tsx","src/app/rules/page.tsx","src/app/privacy/page.tsx"]) need(f,"prose-measure");
need("src/components/arena/ArenaShell.tsx","shell-wide");
need("src/components/arena/form.tsx","btn btn-primary");
ban("src/components/Hero.tsx","rounded-2xl border border-white/10 bg-ink/55");
if(failed) process.exit(1);
console.log("site-wide ux guard ok");
