import type { Metadata } from "next";
import { ArenaPromo } from "@/components/ArenaPromo";
import { DailyPuzzle } from "@/components/DailyPuzzle";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Formats } from "@/components/Formats";
import { Hero } from "@/components/Hero";
import { Letters } from "@/components/Letters";
import { MLCurriculum } from "@/components/MLCurriculum";
import { Meaning } from "@/components/Meaning";
import { Nav } from "@/components/Nav";
import { Reveal } from "@/components/Reveal";
import { Section } from "@/components/Section";
import { SIClock } from "@/components/SIClock";
import { Ticker } from "@/components/Ticker";
import { site } from "@/content/site";

export const metadata: Metadata = {
  alternates: { canonical: `${site.url}/` },
  openGraph: {
    type: "website",
    url: `${site.url}/`,
    siteName: site.name,
    locale: "en_US",
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    site: site.handle,
    creator: site.handle,
    title: `${site.name}: ${site.tagline}`,
    description: site.description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#org` },
    },
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: `${site.url}/`,
      logo: `${site.url}/icon-512.png`,
      sameAs: site.socials.map((s) => s.href),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <Nav />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ArenaPromo />
        <MLCurriculum />
        <Meaning />
        <Ticker />
        <SIClock />

        <Section
          id="daily"
          index="05"
          label="From the notebook · Daily game"
          title={
            <>
              Out-<span className="text-human">thi</span><span className="text-machine">ink</span> the AI.
            </>
          }
          intro="One puzzle a day from a rotating set. The kind that trips up people, and has tripped up machines. Beat it, keep your streak, share your score."
        >
          <Reveal className="mx-auto max-w-4xl">
            <DailyPuzzle />
          </Reveal>
        </Section>

        <Section
          id="letters"
          index="06"
          label="From the notebook · Letters to SI"
          title={
            <>
              Someday, something smarter than us will read everything we wrote.{" "}
              <span className="text-fog">What do you want it to know?</span>
            </>
          }
        >
          <Letters />
        </Section>

        <Formats />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
