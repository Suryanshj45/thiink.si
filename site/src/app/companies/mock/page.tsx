import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { MockLoop } from "@/components/companies/MockLoop";
import { TrademarkDisclaimer } from "@/components/companies/CompanyMark";
import { site } from "@/content/site";

const description = "A sequenced ML interview mock loop on thiink.si — screen, ML coding, system design, case and bar raiser, with mock clocks, hints and editorials.";
const ogTitle = `Mock loop · Companies · ${site.name}`;
const ogImages = [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: site.name }];
export const metadata: Metadata = {
  title: "Mock loop",
  description,
  alternates: { canonical: `${site.url}/companies/mock/` },
  openGraph: { type: "website", url: `${site.url}/companies/mock/`, siteName: site.name, title: ogTitle, description, images: ogImages },
  twitter: { card: "summary_large_image", title: ogTitle, description, images: ogImages },
};

export default function MockPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell pb-24 outline-none">
        <p className="pt-8 text-sm"><Link className="text-machine hover:underline" href="/companies/">← All companies</Link></p>
        <PageHero eyebrow="Companies · Mock loop" title="Train the whole loop." lead={<>Five turns, in order, under a mock clock — the way the day actually feels.</>} />
        <Suspense fallback={<p className="text-fog">Loading your loop…</p>}><MockLoop /></Suspense>
        <TrademarkDisclaimer />
      </main>
      <Footer />
    </>
  );
}
