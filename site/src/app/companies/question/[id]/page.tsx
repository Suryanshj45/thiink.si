import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero, Chip } from "@/components/PageHero";
import { CompanyMark, TrademarkDisclaimer } from "@/components/companies/CompanyMark";
import { Practice } from "@/components/companies/Practice";
import { companies, companyQuestions } from "@/content/companies";
import { site } from "@/content/site";

export function generateStaticParams() { return companyQuestions.map((q) => ({ id: q.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const q = companyQuestions.find((x) => x.id === id);
  if (!q) return {};
  const c = companies.find((x) => x.slug === q.company);
  const title = `${q.title} · ${c?.name} · Companies · ${site.name}`;
  const description = q.prompt.slice(0, 160);
  const url = `${site.url}/companies/question/${q.id}/`;
  const images = [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name }];
  return {
    title: `${q.title} · ${c?.name}`, description, alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: site.name, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function QuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const q = companyQuestions.find((x) => x.id === id);
  if (!q) notFound();
  const c = companies.find((x) => x.slug === q.company)!;
  // Next/previous stay inside this company's questions (wrapping), instead
  // of silently crossing into another company's bank.
  const siblings = companyQuestions.filter((x) => x.company === q.company);
  const idx = siblings.findIndex((x) => x.id === q.id);
  const next = siblings[(idx + 1) % siblings.length];
  const prev = siblings[(idx - 1 + siblings.length) % siblings.length];
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell max-w-4xl pb-24 outline-none">
        <p className="pt-8 text-sm">
          <Link className="text-machine hover:underline" href={`/companies/${c.slug}/`}>← {c.name}</Link>
          <span className="text-faint"> · {q.role} · {q.type}</span>
        </p>
        <PageHero
          tone="medium"
          eyebrow={`${q.topic} · ${q.difficulty} · ${q.recency}`}
          title={q.title}
        >
          <div className="flex flex-wrap items-center gap-2 pt-6">
            <span className="mr-2"><CompanyMark name={c.name} slug={c.slug} /></span>
            <Chip tone="human">{q.frequency}</Chip>
            <Chip>confidence {q.confidence}</Chip>
            <Chip>original adaptation</Chip>
            <Chip>{q.minutes} min</Chip>
          </div>
        </PageHero>

        <section className="paper mount-fade rounded-[1.5rem] p-7 sm:p-10" aria-label="Question">
          <p className="eyebrow paper-eyebrow">The question, as in the room</p>
          <p className="mt-4 text-xl leading-9 sm:text-[1.375rem] sm:leading-[1.65]">{q.prompt}</p>
          <p className="paper-muted mt-6 border-t border-[#101218]/10 pt-5 text-sm leading-6">
            Answer out loud or on paper: metric, constraint, failure mode, evaluation. AI tools vary by loop — practise both ways.
          </p>
        </section>

        <ol className="answer-scaffold" aria-label="Answer scaffold">
          {["Metric","Constraint","Failure mode","Evaluation"].map((s,i)=>(
            <li key={s}><span className="loop-turn-n">{i+1}</span>{s}</li>))}
        </ol>
        <div className="mount-fade-late mt-8"><Practice q={q} /></div>

        <section className="mt-14 border-t border-white/10 pt-8" aria-labelledby="evidence">
          <h2 id="evidence" className="font-serif text-3xl text-snow">Why this question exists</h2>
          <p className="mt-3 max-w-2xl leading-7 text-fog">
            Adapted from {c.name} patterns reported in public sources ({q.recency}). Paraphrased family, original wording and numbers — not a leaked question.
          </p>
          <ul className="mt-5 divide-y divide-white/8 border-y border-white/10">
            {c.sources.map((s) => (
              <li key={s.url} className="row-hover rounded-lg py-4">
                <a className="font-medium text-snow underline-offset-4 hover:underline" href={s.url} target="_blank" rel="noreferrer">
                  {s.title} <span aria-hidden="true" className="text-machine">↗</span>
                </a>
                <span className="block text-sm text-faint sm:inline"> · {s.date} · confidence {s.confidence}</span>
              </li>
            ))}
          </ul>
        </section>

        <nav aria-label={`More ${c.name} questions`} className="mt-12 flex flex-wrap gap-3">
          <Link href={`/companies/question/${next.id}/`} className="btn btn-primary btn-shine"
            aria-label={`Next ${c.name} question: ${next.title}`}>
            Next {c.name} question →
          </Link>
          <Link href={`/companies/question/${prev.id}/`} className="btn btn-secondary"
            aria-label={`Previous ${c.name} question: ${prev.title}`}>
            ← Previous {c.name} question
          </Link>
          <Link href={`/companies/${c.slug}/#questions`} className="btn btn-ghost">All {c.name} questions</Link>
        </nav>
        <p className="mt-3 text-sm text-faint">
          Question {idx + 1} of {siblings.length} for {c.name} · next: {next.title}
        </p>
        <TrademarkDisclaimer />
      </main>
      <Footer />
    </>
  );
}
