import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${site.name} collects (very little), why, and how to remove it.`,
  alternates: { canonical: `${site.url}/privacy/` },
};

const UPDATED = "November 29, 2026";
const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN);

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/8 py-8">
      <h2 className="font-serif text-3xl tracking-tight">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-fog [&_a]:text-snow [&_a]:underline [&_a]:underline-offset-4 [&_code]:font-mono [&_code]:text-sm [&_code]:text-snow">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-6 pb-24 pt-36 outline-none sm:pt-44">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">Updated {UPDATED}</p>
        <h1 className="mt-5 font-serif text-6xl leading-[1.02] tracking-tight sm:text-7xl">Privacy</h1>
        <p className="mt-6 text-lg leading-relaxed text-fog text-pretty">
          The short version: no accounts, no ads, no tracking cookies. We only learn your email address if you
          choose to subscribe, and we never sell it.
        </p>

        <div className="mt-12">
          <Block title="The newsletter">
            <p>
              When you subscribe, your email address goes straight to our newsletter provider, which stores it and
              sends the Sunday brief. It is used for nothing else. Every email has a one-click unsubscribe link, and
              unsubscribing deletes you from the list.
            </p>
          </Block>

          <Block title="Stays on your device">
            <p>
              Your daily puzzle results and any letter you seal are saved in your own browser&apos;s local storage
              (<code>thiink:daily:v1</code> and <code>thiink:letters:v1</code>). They are never sent to us. Remove a
              letter with its Remove button, or clear everything by clearing this site&apos;s data in your browser.
            </p>
          </Block>

          {analyticsEnabled && (
            <Block title="Analytics">
              <p>
                We count visits with Cloudflare Web Analytics. It uses no cookies, does not fingerprint you, and only
                shows us totals such as page views and which countries visits come from.
              </p>
            </Block>
          )}

          <Block title="Hosting and fonts">
            <p>
              This site is static files hosted on GitHub Pages. Like any web server, GitHub may log visitors&apos; IP
              addresses for security; see the{" "}
              <a
                href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement"
                target="_blank"
                rel="noreferrer"
              >
                GitHub privacy statement
              </a>
              . Fonts are served from this site, so your browser makes no requests to font providers.
            </p>
            <p>Links to social networks take you to sites with their own privacy policies.</p>
          </Block>

          <Block title="Questions or deletion">
            <p>
              Email <a href={`mailto:${site.contact}`}>{site.contact}</a> and we&apos;ll answer, or remove anything we
              hold about you. If this policy changes, the date at the top changes with it.
            </p>
          </Block>
        </div>
      </main>
      <Footer />
    </>
  );
}
