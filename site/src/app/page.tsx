import type { Metadata } from "next";
import { FinalCta } from "@/components/FinalCta";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { Faq, Ladder } from "@/components/landing/LadderFaq";
import { ProductDemo } from "@/components/landing/ProductDemo";
import { RoundBeat, Honesty } from "@/components/landing/Story";
import { AnchorRescroll } from "@/components/landing/AnchorRescroll";
import { Meaning } from "@/components/Meaning";
import { companyTracks, curriculum } from "@/components/MLCurriculum";
import { Nav } from "@/components/Nav";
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
      />
      <Nav overlay />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <ProductDemo />
        <RoundBeat />
        <Ladder curriculum={curriculum} companyTracks={companyTracks} />
        <Honesty />
        <Meaning />
        <Faq />
        <FinalCta />
        {/* Last, so its effect runs after the pinned scenes have set
            data-motion heights; see AnchorRescroll. */}
        <AnchorRescroll />
      </main>
      <Footer />
    </>
  );
}
