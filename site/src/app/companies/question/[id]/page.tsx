import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { CompanyMark } from "@/components/companies/CompanyMark";
import { Practice } from "@/components/companies/Practice";
import { companies, companyQuestions } from "@/content/companies";
import { site } from "@/content/site";

export function generateStaticParams(){return companyQuestions.map(q=>({id:q.id}))}
export async function generateMetadata({params}:{params:Promise<{id:string}>}):Promise<Metadata>{
 const {id}=await params;const q=companyQuestions.find(x=>x.id===id);if(!q)return{};
 const c=companies.find(x=>x.slug===q.company);
 return{title:`${q.title} · ${c?.name}`,description:q.prompt.slice(0,160),alternates:{canonical:`${site.url}/companies/question/${q.id}/`}};
}
export default async function QuestionPage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const q=companyQuestions.find(x=>x.id===id);if(!q)notFound();
 const c=companies.find(x=>x.slug===q.company)!;
 const idx=companyQuestions.findIndex(x=>x.id===q.id);
 const next=companyQuestions[(idx+1)%companyQuestions.length];
 return <><Nav/><main className="shell max-w-4xl pb-24">
  <p className="pt-8 text-sm"><Link className="text-machine hover:underline" href={`/companies/${c.slug}/`}>← {c.name}</Link>
   <span className="text-faint"> · {q.role} · {q.type}</span></p>
  <header className="py-10">
   <CompanyMark name={c.name} slug={c.slug}/>
   <p className="eyebrow">{q.topic} · {q.difficulty} · {q.recency}</p>
   <h1 className="mt-3 text-4xl font-semibold tracking-tight text-snow sm:text-5xl">{q.title}</h1>
   <div className="mt-5 flex flex-wrap gap-2 text-xs">
    <span className="chip chip-human">{q.frequency}</span><span className="chip chip-neutral">confidence {q.confidence}</span>
    <span className="chip chip-neutral">original adaptation</span><span className="chip chip-neutral">{q.minutes} min</span>
   </div>
  </header>
  <section className="card mb-8 p-6 sm:p-8" aria-label="Question">
   <p className="text-lg leading-8 text-snow">{q.prompt}</p>
   <p className="mt-5 text-sm leading-6 text-faint">Answer out loud or on paper, as in the room: metric, constraint, failure mode, evaluation. AI tools vary by loop — practise both ways.</p>
  </section>
  <Practice q={q}/>
  <section className="card mt-8 p-6" aria-labelledby="evidence">
   <h2 id="evidence" className="font-semibold text-snow">Why this question exists</h2>
   <p className="mt-2 leading-7 text-fog">Adapted from {c.name} patterns reported in public sources ({q.recency}). Paraphrased family, original wording and numbers — not a leaked question.</p>
   <ul className="mt-3 space-y-1 text-sm">{c.sources.map(s=><li key={s.url}>
    <a className="text-machine hover:underline" href={s.url} target="_blank" rel="noreferrer">{s.title} ↗</a>
    <span className="text-faint"> · {s.date} · {s.confidence}</span></li>)}</ul>
  </section>
  <p className="mt-10"><Link href={`/companies/question/${next.id}/`} className="btn btn-secondary inline-flex min-h-11 items-center px-5 text-sm">Next question →</Link></p>
 </main><Footer/></>;
}
