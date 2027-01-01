import type { Metadata } from "next";
import type React from "react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { CountUp } from "@/components/Motion";
import { Explorer } from "@/components/companies/Explorer";
import { CompanyMark, TrademarkDisclaimer } from "@/components/companies/CompanyMark";
import { Analytics } from "@/components/companies/Analytics";
import { loopHero } from "@/components/companies/loop-hero-data";
import { companies, companyQuestions } from "@/content/companies";
import { site } from "@/content/site";

const description = "Companies on thiink.si — ML interview preparation by company: reported patterns from public candidate experiences, original practice questions, hints, editorials, mock timers and prep paths. No leaked or paywalled questions, no job guarantees.";
export const metadata: Metadata = {
  title: "Companies",
  description,
  alternates: { canonical: `${site.url}/companies/` },
  openGraph: { type: "website", url: `${site.url}/companies/`, siteName: site.name, title: `Companies · ${site.name}`, description, images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name }] },
  twitter: { card: "summary_large_image", title: `Companies · ${site.name}`, description, images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name }] },
};

export default function CompaniesPage() {
  const sourceCount = new Set(companies.flatMap((c) => c.sources.map((x) => x.url))).size;
  const stats: Array<[number, string]> = [
    [companies.length, "companies, loop by loop"],
    [companyQuestions.length, "original questions"],
    [sourceCount, "public sources linked"],
    [0, "leaked or paywalled questions"],
  ];
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell pb-24 outline-none">
        <PageHero
          eyebrow="Companies · Interview training ground"
          title="Prepare for the loop, not the logo."
          lead={<>What ML interviews actually feel like, company by company — patterns from freely available candidate reports of the last five years, turned into <strong className="text-snow">original</strong> practice questions with hints, editorials and a mock clock.</>}
        >
          <div className="flex flex-wrap gap-3 pt-7">
            <a href="#bank" className="btn btn-primary btn-shine">Open the question bank</a>
            <a href="#loops" className="btn btn-secondary">Choose your loop</a>
          </div>
          <figure className="loop-hero-band">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={loopHero} alt="Five nested glass and titanium rings threaded by an amber filament — the interview loop, drawn as an object" width={1200} height={675} fetchPriority="high" className="loop-hero-img" />
            <figcaption className="loop-visual-caption"><span>Screen</span><span>ML coding</span><span>System design</span><span>Case</span><span>Bar raiser</span></figcaption>
          </figure>
          <nav aria-label="On this page" className="mini-toc mt-8">
            <a href="#loops">Loops</a>
            <a href="#bank">Question bank</a>
            <a href="#progress">Where you stand</a>
            <a href="#method">How this is built</a>
          </nav>
        </PageHero>

        <Reveal>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-white/10 py-10 lg:grid-cols-4" aria-label="Companies in numbers">
            {stats.map(([n, label]) => (
              <div key={label}>
                <dd className="display-2 text-snow"><CountUp to={n} /></dd>
                <dt className="mt-2 text-sm leading-6 text-faint">{label}</dt>
              </div>
            ))}
          </dl>
        </Reveal>

        <Reveal>
          <section aria-label="How a loop feels" className="loop-beat">
            <p className="display-section text-snow">The interview is a loop.<br /><em className="loop-beat-em">Train each turn.</em></p>
            <ol className="loop-turns">
              {[["Screen","Can you think out loud?"],["ML coding","Can you build it from scratch?"],["System design","Can you ship it at scale?"],["Case","Can you decide under uncertainty?"]].map(([t,d],i)=>(
                <li key={t}><span className="loop-turn-n">{i+1}</span><strong>{t}</strong><span>{d}</span></li>))}
            </ol>
          </section>
        </Reveal>

        <Reveal>
          <section id="loops" aria-labelledby="companies-grid" className="scroll-mt-28 pt-16">
            <p className="eyebrow">Sixteen loops</p>
            <h2 id="companies-grid" className="display-2 mt-3 text-snow">Choose your loop.</h2>
            <p className="lead mt-4 max-w-2xl">Each company page shows the reported loop shape, the signal interviewers screen for, a prep path and the sources behind it.</p>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {companies.map((c, ci) => {
                const n = companyQuestions.filter((q) => q.company === c.slug).length;
                return (
                  <li key={c.slug} className="company-card-wrap" style={{ "--card-delay": `${(ci % 4) * 70}ms` } as React.CSSProperties}>
                    <Link href={`/companies/${c.slug}/`} className="card card-hover company-card group flex h-full flex-col p-6">
                      <span className="company-card-top"><CompanyMark name={c.name} slug={c.slug} /><span aria-hidden="true" className="company-card-index">{String(ci + 1).padStart(2, "0")}</span></span>
                      <span className="mt-2 text-xs font-semibold uppercase tracking-[0.09em] text-faint">{c.region}</span>
                      <span className="mt-4 block text-sm leading-6 text-fog">{c.focus}</span>
                      <span className="mt-auto block pt-6 text-sm font-medium text-machine">
                        {n} questions · prep path <span aria-hidden="true" className="company-arrow">→</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </Reveal>

        <Reveal>
          <section id="bank" aria-labelledby="bank-heading" className="scroll-mt-28 pt-20">
            <p className="eyebrow">The bank</p>
            <h2 id="bank-heading" className="display-2 mt-3 text-snow">Real feel. Original questions.</h2>
            <p className="lead mt-4 max-w-2xl">Filter by role, topic, difficulty, type and recency. Every question is an original adaptation of a reported pattern — the pressure of the room, without reproducing anyone&apos;s interview.</p>
            <div className="mt-10"><Explorer /></div>
          </section>
        </Reveal>

        <Reveal><div id="progress" className="scroll-mt-28"><Analytics /></div></Reveal>

        <Reveal>
          <section id="method" className="paper paper-sheet mt-20 scroll-mt-28 rounded-[1.5rem] p-7 sm:p-12" aria-labelledby="method-heading">
            <p className="eyebrow paper-eyebrow">Honesty, as everywhere on thiink</p>
            <h2 id="method-heading" className="display-2 mt-3">How this is built — and its limits.</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-3">
              <p className="leading-7"><strong>Public sources only.</strong> <span className="paper-muted">Candidate reports, official guidance and free guides from 2022–2026, linked on each company page with date, evidence type and confidence.</span></p>
              <p className="leading-7"><strong>Patterns, paraphrased.</strong> <span className="paper-muted">No verbatim, leaked or paywalled questions. Frequency means &ldquo;reported pattern&rdquo;, never a promise it will be asked.</span></p>
              <p className="leading-7"><strong>Loops change.</strong> <span className="paper-muted">Team, level and year change everything. Use this to train judgement, then verify process details with your recruiter.</span></p>
            </div>
            <p className="mt-10 font-serif text-2xl italic">Train the judgment. The logo follows.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/arena/" className="btn bg-[#101218] text-[#f3f1ec] hover:bg-black">Train in the Arena</Link>
              <Link href="/manifesto/" className="btn border border-[#101218]/25 text-[#101218] hover:bg-[#101218]/5">Why thiink exists</Link>
            </div>
          </section>
        </Reveal>
        <TrademarkDisclaimer />
      </main>
      <Footer />
    </>
  );
}
