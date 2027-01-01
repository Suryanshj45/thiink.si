"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { companies, companyQuestions } from "@/content/companies";

const uniq=(k:"role"|"topic"|"difficulty"|"type"|"recency")=>[...new Set(companyQuestions.map(q=>q[k]))].sort();
export function Explorer({fixedCompany}:{fixedCompany?:string}){
 const [company,setCompany]=useState(fixedCompany||"all"),[role,setRole]=useState("all"),[topic,setTopic]=useState("all"),
 [diff,setDiff]=useState("all"),[type,setType]=useState("all"),[rec,setRec]=useState("all"),[query,setQuery]=useState(""),[page,setPage]=useState({key:"",shown:48});
 const list=useMemo(()=>companyQuestions.filter(q=>
  (company==="all"||q.company===company)&&(role==="all"||q.role===role)&&(topic==="all"||q.topic===topic)&&
  (diff==="all"||q.difficulty===diff)&&(type==="all"||q.type===type)&&(rec==="all"||q.recency===rec)&&
  (q.title+" "+q.prompt).toLowerCase().includes(query.toLowerCase())),[company,role,topic,diff,type,rec,query]);
 const filterKey=[company,role,topic,diff,type,rec,query].join("|"); const shown=page.key===filterKey?page.shown:48;
 const sel="min-h-11 rounded-lg border border-white/10 bg-ink-2 px-3 text-sm text-snow";
 const name=(s:string)=>companies.find(c=>c.slug===s)?.name||s;
 return <section aria-label="Question bank">
  <div className="card p-4 sm:p-5">
   <div className="flex flex-wrap items-center gap-2">
    <input aria-label="Search questions" placeholder="Search the bank…" value={query} onChange={e=>setQuery(e.target.value)} className={`${sel} min-w-52 flex-1`}/>
    {!fixedCompany&&<select aria-label="Company" className={sel} value={company} onChange={e=>setCompany(e.target.value)}><option value="all">All companies</option>{companies.map(c=><option key={c.slug} value={c.slug}>{c.name}</option>)}</select>}
    <select aria-label="Role" className={sel} value={role} onChange={e=>setRole(e.target.value)}><option value="all">All roles</option>{uniq("role").map(v=><option key={v}>{v}</option>)}</select>
    <select aria-label="Topic" className={sel} value={topic} onChange={e=>setTopic(e.target.value)}><option value="all">All topics</option>{uniq("topic").map(v=><option key={v}>{v}</option>)}</select>
    <select aria-label="Difficulty" className={sel} value={diff} onChange={e=>setDiff(e.target.value)}><option value="all">Any difficulty</option>{uniq("difficulty").map(v=><option key={v}>{v}</option>)}</select>
    <select aria-label="Type" className={sel} value={type} onChange={e=>setType(e.target.value)}><option value="all">Any type</option>{uniq("type").map(v=><option key={v}>{v}</option>)}</select>
    <select aria-label="Recency" className={sel} value={rec} onChange={e=>setRec(e.target.value)}><option value="all">Any recency</option>{uniq("recency").map(v=><option key={v}>{v}</option>)}</select>
   </div>
   <p className="mt-3 text-sm text-faint" role="status">{list.length} original adaptations · showing {Math.min(shown,list.length)} · reported patterns, paraphrased · sources on each company page</p>
  </div>
  <ul className="mt-4 divide-y divide-white/[0.07] overflow-hidden rounded-2xl border border-white/[0.08]">
   {list.slice(0,shown).map(q=><li key={q.id}>
    <Link href={`/companies/question/${q.id}/`} className="row-hover group grid gap-2 bg-surface/60 p-5 transition hover:bg-white/[0.04] sm:grid-cols-[1fr_auto] sm:items-center">
     <span>
      <span className="text-xs font-semibold uppercase tracking-[0.09em] text-machine">{name(q.company)} · {q.role}</span>
      <span className="mt-1 block text-lg font-semibold text-snow group-hover:underline">{q.title}</span>
      <span className="mt-1 line-clamp-2 block max-w-3xl text-sm leading-6 text-fog">{q.prompt}</span>
     </span>
     <span className="flex flex-wrap gap-2 text-xs text-mist sm:justify-end">
      <span className="chip chip-neutral">{q.topic}</span><span className="chip chip-human">{q.difficulty}</span>
      <span className="chip chip-neutral">{q.type}</span><span className="chip chip-neutral">{q.minutes} min</span><span className="chip chip-neutral">{q.recency}</span>
     </span>
    </Link></li>)}
   {list.length===0&&<li className="bg-surface/60 p-8 text-fog">No questions match. Loosen one filter — real loops are narrower than this bank.</li>}
  </ul>
  {shown<list.length&&<button type="button" onClick={()=>setPage({key:filterKey,shown:shown+48})} className="btn btn-secondary mt-5 inline-flex min-h-11 items-center px-5 text-sm">Show more · {list.length-shown} remaining</button>}
 </section>;
}
