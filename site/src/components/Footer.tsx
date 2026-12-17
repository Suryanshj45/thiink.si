import Link from "next/link";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-white/8 px-6 py-14">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <Wordmark className="text-3xl" />
          <p className="mt-3 font-serif text-xl italic text-fog">Think twice. Think SI.</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-fog">Arena rounds training human judgment, measured against a published AI baseline.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm sm:flex sm:gap-16">
          <ul className="space-y-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-fog transition hover:text-snow">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-1">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center text-fog transition hover:text-snow">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="space-y-1">
            <li>
              <Link href="/privacy/" className="inline-flex min-h-11 items-center text-fog transition hover:text-snow">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/rules/" className="inline-flex min-h-11 items-center text-fog transition hover:text-snow">
                Arena rules
              </Link>
            </li>
            <li>
              <Link href="/manifesto/" className="inline-flex min-h-11 items-center text-fog transition hover:text-snow">
                Manifesto
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.contact}`} className="inline-flex min-h-11 items-center text-fog transition hover:text-snow">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 flex max-w-6xl flex-col gap-2 border-t border-white/8 pt-6 font-mono text-xs text-white/55 sm:flex-row sm:justify-between">
        <span>© 2026 thiink.si · {site.handle}</span>
        <span>Made by humans, with machines. Not affiliated with any AI lab.</span>
      </div>
    </footer>
  );
}
