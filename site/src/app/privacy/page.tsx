import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { site } from "@/content/site";

const description = `What ${site.name} collects, why, and how to remove it.`;

export const metadata: Metadata = {
  title: "Privacy",
  description,
  alternates: { canonical: `${site.url}/privacy/` },
  openGraph: {
    type: "website",
    url: `${site.url}/privacy/`,
    siteName: site.name,
    locale: "en_US",
    title: `Privacy · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
  twitter: {
    card: "summary_large_image",
    site: site.handle,
    creator: site.handle,
    title: `Privacy · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
};

const UPDATED = "27 December 2026";
const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN);

function Block({ title, children }: { title: string; children: ReactNode }) {
  const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 48);
  return (
    <section id={id} className="border-t border-white/8 py-8">
      <h2 className="text-2xl font-semibold tracking-tight text-snow">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-fog [&_a]:text-snow [&_a]:underline [&_a]:underline-offset-4 [&_code]:font-mono [&_code]:text-sm [&_code]:text-snow [&_li]:ml-5 [&_li]:list-disc">
        {children}
      </div>
    </section>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <Nav />
      <main id="main" tabIndex={-1} className="shell pb-24 pt-14 outline-none sm:pt-20">
        <PageHero eyebrow={`Updated ${UPDATED}`} title="Privacy" lead="The short version: thiink.si collects as little as it can. No ads, no tracking cookies, and we never sell your data. If you only read the site, we learn almost nothing about you. If you join the arena, we store what the contest needs to run — your account, your handle, and your entries — and you can ask us to delete it." />
        <div className="prose-measure">

        <nav aria-label="On this page" className="mini-toc mt-10"><a href="#reading-the-site">Reading the site</a><a href="#stays-on-your-device">Stays on your device</a><a href="#the-newsletter">The newsletter</a><a href="#arena-accounts">Arena accounts</a><a href="#email">Email</a><a href="#how-long-we-keep-it">How long we keep it</a><a href="#your-choices-export-and-deletion">Your choices</a><a href="#children">Children</a><a href="#changes-and-contact">Changes and contact</a></nav>
        <div className="editorial-blocks mt-4">
          <Block title="Reading the site">
            <p>
              thiink.si is hosted on Cloudflare Pages. Like any web host, Cloudflare may log visitors&apos; IP
              addresses and request details for security and reliability; see{" "}
              <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">
                Cloudflare&apos;s privacy policy
              </a>
              . Fonts are served from this site, so your browser makes no requests to font providers. Links to social
              networks take you to sites with their own privacy policies.
            </p>
          </Block>

          <Block title="Stays on your device">
            <p>
              Your daily puzzle results and any letter you seal are saved in your own browser&apos;s local storage
              (<code>thiink:daily:v1</code> and <code>thiink:letters:v1</code>). They are never sent to us. Remove a
              letter with its Remove button, or clear everything by clearing this site&apos;s data in your browser.
            </p>
            <p>
              If you arrive through a campaign link, we also save a first-touch channel tag in local storage
              (<code>thiink:source</code>): only the sanitised <code>utm_source</code>, <code>utm_medium</code> and{" "}
              <code>utm_campaign</code> values, never the full URL, referrer or any identifier. It stays on your
              device unless you register for an arena round, when it is sent once and stored with that registration
              so we can tell which channels bring participants. The first tag wins and is never overwritten; clear
              this site&apos;s data in your browser to remove it before registering.
            </p>
            <p>
              If you sign in to the arena, our authentication provider (Supabase) keeps your session in local
              storage so you stay signed in between visits. Signing out, or clearing this site&apos;s data, removes
              it from your browser.
            </p>
          </Block>

          <Block title="The newsletter">
            <p>
              When you subscribe, your email address goes to our newsletter provider, which stores it and sends the
              Sunday brief. It is used for nothing else. Every email has a one-click unsubscribe link, and
              unsubscribing deletes you from the list.
            </p>
          </Block>

          <Block title="Arena accounts">
            <p>
              If you join the arena (our ML contest), we create an account for you with our database and
              authentication provider, Supabase. We store:
            </p>
            <ul className="space-y-2">
              <li>your email address and a securely hashed password (we never see the password itself);</li>
              <li>
                the handle you claim, which is shown to other participants, plus the country and fields you
                optionally pick when claiming it;
              </li>
              <li>
                your contest activity: rounds you register for (including the first-touch channel tag described
                above, if one was saved on your device), the answers and other work you submit, your decision log
                in AI-allowed rounds (the models and tools you declare, your approach, how you verified your work,
                and your reflections), scores and standings, and — if you are invited to a live defence — the notes
                and scores from that defence;
              </li>
              <li>
                fair-play signals such as attempt start and finish times, and paste, copy and tab-switch events
                recorded in the solve room while a round is live, as process evidence to help keep the contest
                fair.
              </li>
            </ul>
            <p>
              Your submissions, decision log and defence are visible only to you and the organisers who score them;
              other participants see your handle, scores and standings, not your work. We use this data only to run
              the contest, judge entries, publish results, and keep the contest fair. We do not use your submissions
              or decision logs to train AI models, and when we test problems against AI models we aim to use
              settings or API access where inputs are not used for training.
            </p>
            <p>
              The <Link href="/rules/">arena rules</Link> explain how the contest itself works.
            </p>
          </Block>

          <Block title="Email">
            <p>
              We send account email (confirmation, password reset) and contest email (round invitations, deadlines,
              results) through Resend, our email provider. We do not send marketing email to arena accounts beyond
              the newsletter you separately subscribed to.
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

          <Block title="How long we keep it">
            <p>
              Account and contest data is kept while your account exists and for as long as results are published, so
              standings and published results remain accurate. Newsletter data is kept until you unsubscribe.
            </p>
          </Block>

          <Block title="Your choices: export and deletion">
            <p>
              Email <a href={`mailto:${site.contact}`}>{site.contact}</a> and we will send you a copy of the data we
              hold about you, correct it, or delete your account and contest entries. Deleting your account removes
              your email, handle and entries; anonymised results already published may remain without your name. We aim to respond within 30 days.
            </p>
          </Block>

          <Block title="Children">
            <p>The arena is for people aged 18 or over.</p>
          </Block>

          <Block title="Changes and contact">
            <p>
              thiink.si is operated by Suryansh. If this policy changes, the date at the top changes with it, and
              material changes will be announced on the site. Questions:{" "}
              <a href={`mailto:${site.contact}`}>{site.contact}</a>.
            </p>
            <p>Two minds. One future. Your data stays yours.</p>
          </Block>
        </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
