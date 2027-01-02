import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { PageHero } from "@/components/PageHero";
import { newsletter, site } from "@/content/site";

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
    title: `Privacy · ${site.name}`,
    description,
    images: [{ url: `${site.url}/og.png`, width: 1200, height: 630, alt: `${site.name}: ${site.tagline}` }],
  },
};

const UPDATED = "2 January 2027";
const analyticsEnabled = Boolean(process.env.NEXT_PUBLIC_CF_ANALYTICS_TOKEN);

function Block({ id, title, children }: { id: string; title: string; children: ReactNode }) {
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

        <nav aria-label="On this page" className="mini-toc mt-10"><a href="#reading-the-site">Reading the site</a><a href="#stays-on-your-device">Stays on your device</a><a href="#companies-practice">Companies practice</a>{newsletter.action ? <a href="#the-newsletter">The newsletter</a> : null}<a href="#arena-accounts">Arena accounts</a><a href="#email">Email</a>{analyticsEnabled ? <a href="#analytics">Analytics</a> : null}<a href="#how-long-we-keep-it">How long we keep it</a><a href="#your-choices-export-and-deletion">Your choices</a><a href="#children">Children</a><a href="#changes-and-contact">Changes and contact</a></nav>
        <div className="editorial-blocks mt-4">
          <Block id="reading-the-site" title="Reading the site">
            <p>
              thiink.si is hosted on Cloudflare Pages. Like any web host, Cloudflare may log visitors&apos; IP
              addresses and request details for security and reliability; see{" "}
              <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noreferrer">
                Cloudflare&apos;s privacy policy
              </a>
              . Fonts are served from this site, so your browser makes no requests to font providers. Links to social
              networks take you to sites with their own privacy policies.
            </p>
            <p>
              Sign-in and sign-up pages may load Cloudflare Turnstile, a bot check, from{" "}
              <code>challenges.cloudflare.com</code>. When it is enabled, Cloudflare receives the request details
              needed to tell a person from a bot (such as your IP address and browser signals) under its privacy
              policy above, and returns a one-time token that our authentication provider verifies. Turnstile may
              also store a token or cookie in your browser to remember the check. We do not use it for advertising
              or cross-site tracking.
            </p>
          </Block>

          <Block id="stays-on-your-device" title="Stays on your device">
            <p>
              Your Companies practice grades are saved in your own browser&apos;s local storage
              (<code>thiink-companies-progress-v1</code>) so the question bank remembers what you have practised.
              Signed out, they stay on your device; signed in, they also sync to your account (see{" "}
              <a href="#companies-practice">Companies practice</a> below). Clear this site&apos;s data in your
              browser to remove the local copy.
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
            <p>
              After a site update, an open tab can briefly hold stale code. To recover without looping, the site
              keeps a temporary reload marker (the page path and a timestamp) in session storage; it is never sent
              anywhere and disappears when you close the tab.
            </p>
          </Block>

          <Block id="companies-practice" title="Companies practice">
            <p>
              In the <Link href="/companies/">Companies</Link> section you can grade your own practice attempts
              (&ldquo;Nailed it&rdquo;, &ldquo;Partial&rdquo; or &ldquo;Missed&rdquo;). Each grade is stored on
              your device as described above. If you are signed in, grades also sync to your account — the question
              id and your grade, nothing about how you answered — so your progress follows you between devices and
              powers your weakness analytics. Only you can read your synced grades. Signing out stops syncing;
              grades already synced stay with your account until you ask us to delete them (see{" "}
              <a href="#your-choices-export-and-deletion">Your choices</a>).
            </p>
          </Block>

          {newsletter.action ? (
          <Block id="the-newsletter" title="The newsletter">
            <p>
              The email-announcements form sends your email address directly from your browser to our newsletter
              provider, which therefore also receives the usual request details (such as your IP address and
              browser). The provider stores the address and sends round announcements; it is used for nothing
              else, and subscribing is not an Arena account or round registration. Signup is only complete once
              you confirm from the confirmation email — if no confirmation email arrives, you are not subscribed.
              An invisible anti-spam field in the form discards automated submissions. Every announcement email
              carries an unsubscribe link; unsubscribing stops the emails, and you can also email us (below) to
              have the address removed.
            </p>
          </Block>
          ) : null}

          <Block id="arena-accounts" title="Arena accounts">
            <p>
              If you join the Arena (our community training ground), we create an account for you with our database and
              authentication provider, Supabase. Creating an account is not registering for a round — registration
              is a separate step for each round. We store:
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
              or decision logs to train AI models.
            </p>
            <p>
              The <Link href="/rules/">arena rules</Link> explain how the contest itself works.
            </p>
          </Block>

          <Block id="email" title="Email">
            <p>
              We send account email (confirmation, password reset) and contest email (round invitations, deadlines,
              results) through Resend, our email provider, which receives your email address and the message
              content in order to deliver it. Account and contest email is part of running your account; we do
              not send marketing email to Arena accounts
              {newsletter.action ? " beyond the newsletter you separately subscribed to" : ""}.
            </p>
          </Block>

          {analyticsEnabled && (
            <Block id="analytics" title="Analytics">
              <p>
                We count visits with Cloudflare Web Analytics. It uses no cookies, does not fingerprint you, and only
                shows us totals such as page views and which countries visits come from.
              </p>
            </Block>
          )}

          <Block id="how-long-we-keep-it" title="How long we keep it">
            <p>
              Account and contest data — including submissions, decision logs, defence notes and fair-play signals —
              is kept while your account exists and for as long as results are published, so standings and
              published results remain accurate. Synced Companies grades are kept while your account
              exists.{newsletter.action ? " Newsletter data is kept until you unsubscribe or ask us to remove it." : ""}
            </p>
          </Block>

          <Block id="your-choices-export-and-deletion" title="Your choices: export and deletion">
            <p>
              Email <a href={`mailto:${site.contact}`}>{site.contact}</a> and we will send you a copy of the data we
              hold about you, correct it, or delete your account and contest entries. Deleting your account removes
              your email, handle, entries, decision logs and synced Companies grades from our live systems;
              anonymised results already published may remain without your name. The same address is the contact
              for any privacy question or complaint. We aim to respond within 30 days.
            </p>
          </Block>

          <Block id="children" title="Children">
            <p>The arena is for people aged 18 or over. If we learn an account belongs to someone under 18, we will delete it; a parent or guardian can also email us at the address below to have it removed.</p>
          </Block>

          <Block id="changes-and-contact" title="Changes and contact">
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
