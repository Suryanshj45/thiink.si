import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { SplitWords } from "@/components/Motion";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This thiink.si page doesn't exist, or it moved.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Nav />
      {/* Nav is sticky (in flow) here, not an overlay, so the old
          pt-36/min-h-[80svh] stacked a second nav-height of empty
          space on top of it. One comfortable band is enough. */}
      <main
        id="main"
        tabIndex={-1}
        className="relative isolate flex min-h-[62svh] items-center justify-center overflow-hidden px-6 py-16 text-center outline-none sm:py-20"
      >
        <div aria-hidden="true" className="grid-lines absolute inset-0 -z-10 opacity-50" />
        <span aria-hidden="true" className="iota-watermark absolute left-1/2 top-6 -z-10 -translate-x-1/2 text-[10rem] sm:text-[16rem]">ιι</span>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-fog">Error 404</p>
          <h1 className="mt-5 font-serif text-[clamp(2.75rem,9vw,6.5rem)] leading-[0.95] tracking-tight text-balance">
            <SplitWords parts={[{ text: "This page" }, { text: "out-thiinked", className: "italic text-human" }, { text: "us." }]} />
          </h1>
          <span aria-hidden="true" className="hero-rule mx-auto" />
          <p className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-fog text-pretty">
            It doesn&apos;t exist, or it moved. The Arena and the Companies questions are still waiting, though.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/arena/" className="btn btn-primary btn-shine min-h-12 px-6">
              Go to the Arena
            </Link>
            <Link href="/companies/" className="btn btn-secondary min-h-12 px-6">
              Companies questions
            </Link>
            <Link href="/" className="btn btn-secondary min-h-12 px-6">
              Back to home
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
