import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy",
  description: `What ${site.name} collects, why, and how to remove it.`,
  alternates: { canonical: `${site.url}/privacy/` },
};

const UPDATED = "17 December 2026";
const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN);

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-white/8 py-8">
      <h2 className="font-serif text-3xl tracking-tight">{title}</h2>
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
      <main id="main" tabIndex={-1} className="mx-auto max-w-2xl px-6 pb-24 pt-36 outline-none sm:pt-44">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-fog">Updated {UPDATED}</p>
        <h1 className="mt-5 font-serif text-6xl leading-[1.02] tracking-tight sm:text-7xl">Privacy</h1>
        <p className="mt-6 text-lg leading-relaxed text-fog text-pretty">
          The short version: thiink.si collects as little as it can. No ads, no tracking cookies, and we never sell
          your data. If you only read the site, we learn almost nothing about you. If you join the arena, we store
          what the contest needs to run — your account, your handle, and your entries — and you can ask us to delete
          it.
        </p>

        <div className="mt-12">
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
              If you join the arena (our human-vs-AI contest), we create an account for you with our database and
              authentication provider, Supabase. We store:
            </p>
            <ul className="space-y-2">
              <li>your email address and a securely hashed password (we never see the password itself);</li>
              <li>the handle you claim, which is shown to other participants;</li>
              <li>
                your contest activity: rounds you register for, problems you submit (including answers and reference
                solutions, which are kept secret from other participants), answers you submit as a checker or solver,
                scores and standings, and fair-play signals such as attempt start and finish times. The platform is
                also designed to record paste, copy and page-visibility events during timed attempts, to help keep
                the contest fair.
              </li>
            </ul>
            <p>
              Problem answers and solutions are visible only to the setter who wrote them and to the organiser. Other
              participants never receive them. We use this data only to run the contest, judge entries, publish
              results with setter credit, and keep the contest fair. We do not use your problems or answers to train
              AI models, and when we test problems against AI models we aim to use settings or API access where inputs
              are not used for training.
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
              standings and setter credits remain accurate. Newsletter data is kept until you unsubscribe.
            </p>
          </Block>

          <Block title="Your choices: export and deletion">
            <p>
              Email <a href={`mailto:${site.contact}`}>{site.contact}</a> and we will send you a copy of the data we
              hold about you, correct it, or delete your account and contest entries. Deleting your account removes
              your email, handle and entries; anonymised results already published (for example, that a problem
              survived the gauntlet) may remain without your name. We aim to respond within 30 days.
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
      </main>
      <Footer />
    </>
  );
}
