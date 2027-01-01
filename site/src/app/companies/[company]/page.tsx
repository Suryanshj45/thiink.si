import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Explorer } from "@/components/companies/Explorer";
import { CompanyMark, TrademarkDisclaimer } from "@/components/companies/CompanyMark";
import { companies, companyQuestions } from "@/content/companies";
import { site } from "@/content/site";

export function generateStaticParams(){return companies.map(c=>({company:c.slug}))}
export async function generateMetadata({params}:{params:Promise<{company:string}>}):Promise<Metadata>{
 const {company}=await params;const c=companies.find(x=>x.slug===company);
 if(!c)return{};const description=`${c.name} ML interview preparation on thiink.si: ${c.focus}. Reported loop, original practice questions, prep path and public sources.`;
 return{title:`${c.name} ML interviews`,description,alternates:{canonical:`${site.url}/companies/${c.slug}/`},
  openGraph:{type:"website",url:`${site.url}/companies/${c.slug}/`,siteName:site.name,title:`${c.name} · Companies · ${site.name}`,description,images:[{url:`${site.url}/og.png`,width:1200,height:630,alt:site.name}]}};
}
export default async function CompanyPage({params}:{params:Promise<{company:string}>}){
 const {company}=await params;const c=companies.find(x=>x.slug===company);if(!c)notFound();
 const qs=companyQuestions.filter(q=>q.company===c.slug);
 return <><Nav/><main className="shell pb-24">
  <p className="pt-8 text-sm"><Link className="text-machine hover:underline" href="/companies/">← All companies</Link></p>
  <div className="pt-10"><CompanyMark name={c.name} slug={c.slug} size="lg"/></div>
  <PageHero eyebrow={`Companies · ${c.region}`} title={`${c.name}, as reported.`} lead={<>{c.focus}. <span className="text-snow">{c.signal}</span></>}/>
  <div className="mb-12 grid gap-4 lg:grid-cols-3">
   <section className="card p-6" aria-labelledby="loop"><h2 id="loop" className="font-semibold text-snow">Reported loop shape</h2>
    <p className="mt-3 leading-7 text-fog">{c.loop}</p>
    <p className="mt-3 text-sm text-faint">Typical, team- and level-dependent — not a guarantee.</p></section>
   <section className="card p-6 lg:col-span-2" aria-labelledby="path"><h2 id="path" className="font-semibold text-snow">Prep path</h2>
    <ol className="mt-4 space-y-3">{c.path.map((p,i)=><li key={p} className="flex gap-3 text-fog">
     <span aria-hidden="true" className="flex size-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-sm text-human">{i+1}</span>{p}</li>)}</ol>
    {qs[0]&&<Link href={`/companies/question/${qs[0].id}/`} className="btn btn-primary mt-6 inline-flex min-h-11 items-center px-5 text-sm">Start mock · {qs.length} questions</Link>}
   </section>
  </div>
  <section aria-labelledby="qs" className="mb-14"><h2 id="qs" className="mb-6 text-2xl font-semibold text-snow">{c.name} questions</h2>
   <Explorer fixedCompany={c.slug}/></section>
  <section aria-labelledby="sources" className="card p-6 sm:p-8">
   <h2 id="sources" className="text-xl font-semibold text-snow">Source evidence</h2>
   <p className="mt-2 max-w-3xl text-sm leading-6 text-faint">Patterns paraphrased from these freely available sources, accessed 1 January 2027. Questions above are original adaptations written for thiink.si.</p>
   <ul className="mt-5 divide-y divide-white/[0.07]">{c.sources.map(s=><li key={s.url} className="py-4">
    <a href={s.url} target="_blank" rel="noreferrer" className="font-medium text-machine hover:underline">{s.title} ↗</a>
    <p className="mt-1 text-sm text-fog">{s.date} · {s.evidence} · confidence {s.confidence}</p></li>)}</ul>
  </section>
 <TrademarkDisclaimer/></main><Footer/></>;
}
