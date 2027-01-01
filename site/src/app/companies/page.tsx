import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Explorer } from "@/components/companies/Explorer";
import { companies, companyQuestions } from "@/content/companies";
import { site } from "@/content/site";

const description="Companies on thiink.si — ML interview preparation by company: reported patterns from public candidate experiences, original practice questions, hints, editorials, mock timers and prep paths. No leaked or paywalled questions, no job guarantees.";
export const metadata:Metadata={title:"Companies",description,alternates:{canonical:`${site.url}/companies/`},
 openGraph:{type:"website",url:`${site.url}/companies/`,siteName:site.name,title:`Companies · ${site.name}`,description,images:[{url:`${site.url}/og.png`,width:1200,height:630,alt:site.name}]}};

export default function CompaniesPage(){
 return <><Nav/><main className="shell pb-24">
  <PageHero eyebrow="Companies" title="Prepare for the loop, not the logo."
   lead={<>What ML interviews actually feel like, company by company — patterns from freely available candidate reports of the last five years, turned into <strong className="text-snow">original</strong> practice questions with hints, editorials and a mock clock.</>}/>
  <dl className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
   {[[String(companies.length),"companies"],[String(companyQuestions.length),"original questions"],["39","public sources audited"],["0","leaked or paywalled questions"]].map(([n,l])=>
    <div key={l} className="card p-5"><dt className="order-2 mt-1 block text-sm text-faint">{l}</dt><dd className="text-4xl font-semibold text-snow">{n}</dd></div>)}
  </dl>
  <section aria-labelledby="companies-grid" className="mb-16">
   <h2 id="companies-grid" className="mb-6 text-2xl font-semibold text-snow">Choose your loop</h2>
   <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {companies.map(c=>{const n=companyQuestions.filter(q=>q.company===c.slug).length;return <li key={c.slug}>
     <Link href={`/companies/${c.slug}/`} className="card card-hover block h-full p-5">
      <span aria-hidden="true" className="flex size-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] font-serif text-xl text-human">{c.name[0]}</span>
      <span className="mt-4 block text-lg font-semibold text-snow">{c.name}</span>
      <span className="mt-1 block text-xs uppercase tracking-wide text-faint">{c.region}</span>
      <span className="mt-3 block text-sm leading-6 text-fog">{c.focus}</span>
      <span className="mt-4 block text-sm text-machine">{n} questions · prep path →</span>
     </Link></li>})}
   </ul>
  </section>
  <section aria-labelledby="bank" className="mb-16">
   <h2 id="bank" className="mb-2 text-2xl font-semibold text-snow">The question bank</h2>
   <p className="mb-6 max-w-3xl text-fog">Filter by role, topic, difficulty, type and recency. Every question is an original adaptation of a reported pattern — the real feel, without reproducing anyone&apos;s interview.</p>
   <Explorer/>
  </section>
  <section className="card p-6 sm:p-8" aria-labelledby="method">
   <h2 id="method" className="text-xl font-semibold text-snow">How this is built — and its limits</h2>
   <div className="mt-4 grid gap-6 text-fog sm:grid-cols-3">
    <p><strong className="text-snow">Public sources only.</strong> Candidate reports, official guidance and free guides from 2022–2026, linked on each company page with date, evidence type and confidence.</p>
    <p><strong className="text-snow">Patterns, paraphrased.</strong> No verbatim, leaked or paywalled questions. Frequency means &ldquo;reported pattern&rdquo;, never a promise it will be asked.</p>
    <p><strong className="text-snow">Loops change.</strong> Team, level and year change everything. Use this to train judgement, then verify process details with your recruiter.</p>
   </div>
  </section>
 </main><Footer/></>;
}
