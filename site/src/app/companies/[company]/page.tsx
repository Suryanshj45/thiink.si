import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero, Chip } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { Explorer } from "@/components/companies/Explorer";
import { CompanyMark, TrademarkDisclaimer } from "@/components/companies/CompanyMark";
import { companies, companyQuestions } from "@/content/companies";
import { site } from "@/content/site";

export function generateStaticParams() { return companies.map((c) => ({ company: c.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ company: string }> }): Promise<Metadata> {
  const { company } = await params;
  const c = companies.find((x) => x.slug === company);
  if (!c) return {};
  const description = `${c.name} ML interview preparation on thiink.si: ${c.focus}. Reported loop, original practice questions, prep path and public sources.`;
  return {
    title: `${c.name} ML interviews`, description, alternates: { canonical: `${site.url}/companies/${c.slug}/` },
    openGraph: { type: "website", url: `${site.url}/companies/${c.slug}/`, siteName: site.name, title: `${c.name} · Companies · ${site.name}`, description, images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name }] },
    twitter: { card: "summary_large_image", title: `${c.name} · Companies · ${site.name}`, description, images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name }] },
  };
}

export default async function CompanyPage({ params }: { params: Promise<{ company: string }> }) {
  const { company } = await params;
  const c = companies.find((x) => x.slug === company);
  if (!c) notFound();
  const qs = companyQuestions.filter((q) => q.company === c.slug);
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell pb-24 outline-none">
        <p className="pt-8 text-sm"><Link className="text-machine hover:underline" href="/companies/">← All companies</Link></p>
        <PageHero
          eyebrow={`Companies · ${c.region}`}
          title={`${c.name}, as reported.`}
          lead={<>{c.focus}. <span className="text-snow">{c.signal}</span></>}
        >
          <div className="flex flex-wrap items-center gap-3 pt-7">
            <CompanyMark name={c.name} slug={c.slug} size="lg" />
            <Chip tone="human">{qs.length} original questions</Chip>
            <Chip>{c.sources.length} public sources</Chip>
          </div>
          <div className="flex flex-wrap gap-3 pt-6">
            {qs[0] && <Link href={`/companies/question/${qs[0].id}/`} className="btn btn-primary btn-shine">Start mock</Link>}
            <a href="#questions" className="btn btn-secondary">Browse questions</a>
            <a href="#sources" className="btn btn-ghost">Source evidence</a>
          </div>
        </PageHero>

        <Reveal>
          <figure className="paper paper-sheet signal-sheet">
            <p className="eyebrow paper-eyebrow">The signal they screen for</p>
            <blockquote className="signal-quote">{c.signal}</blockquote>
            <div className="signal-facts">
              <p><strong>{qs.length}</strong><span>original questions</span></p>
              <p><strong>{c.sources.length}</strong><span>public sources</span></p>
              <p><strong>{c.region}</strong><span>reported region</span></p>
            </div>
            <figcaption className="paper-muted text-sm">Reported pattern — paraphrased, team- and level-dependent.</figcaption>
          </figure>
        </Reveal>

        <Reveal>
          <div className="editorial-blocks grid gap-10 border-t border-white/10 pt-4 lg:grid-cols-2">
            <section aria-labelledby="loop" className="py-8">
              <h2 id="loop" className="text-2xl font-semibold tracking-tight text-snow">Reported loop shape</h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-fog">{c.loop}</p>
              <p className="mt-4 text-sm text-faint">Typical, team- and level-dependent — not a guarantee.</p>
            </section>
            <section aria-labelledby="path" className="py-8">
              <h2 id="path" className="text-2xl font-semibold tracking-tight text-snow">Prep path</h2>
              <ol className="mt-5 divide-y divide-white/8 border-t border-white/10">
                {c.path.map((p, i) => (
                  <li key={p} className="row-hover flex items-baseline gap-4 rounded-lg py-4 text-fog">
                    <span aria-hidden="true" className="font-serif text-xl italic text-human">{i + 1}.</span>
                    <span className="leading-7">{p}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </Reveal>

        <Reveal>
          <section id="questions" aria-labelledby="qs" className="scroll-mt-28 pt-14">
            <p className="eyebrow">Practice</p>
            <h2 id="qs" className="display-2 mt-3 text-snow">{c.name} questions.</h2>
            <p className="lead mt-4 max-w-2xl">Original adaptations of reported patterns, with a mock clock, progressive hints and an editorial for each.</p>
            <div className="mt-10"><Explorer fixedCompany={c.slug} /></div>
          </section>
        </Reveal>

        <Reveal>
          <section id="sources" aria-labelledby="sources-heading" className="scroll-mt-28 pt-16">
            <p className="eyebrow">Evidence</p>
            <h2 id="sources-heading" className="display-2 mt-3 text-snow">Source evidence.</h2>
            <p className="mt-4 max-w-3xl leading-7 text-fog">Patterns paraphrased from these freely available sources, accessed 1 January 2027. Questions above are original adaptations written for thiink.si.</p>
            <ul className="mt-8 divide-y divide-white/8 border-y border-white/10">
              {c.sources.map((s) => (
                <li key={s.url} className="row-hover rounded-lg py-5">
                  <a href={s.url} target="_blank" rel="noreferrer" className="text-lg font-medium text-snow underline-offset-4 hover:underline">{s.title} <span aria-hidden="true" className="text-machine">↗</span></a>
                  <p className="mt-1 text-sm text-faint">{s.date} · {s.evidence} · confidence {s.confidence}</p>
                </li>
              ))}
            </ul>
          </section>
        </Reveal>
        <TrademarkDisclaimer />
      </main>
      <Footer />
    </>
  );
}
