import Link from "next/link";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="site-footer border-t border-white/10 py-14">
      <div className="shell flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <Wordmark className="text-3xl" />
          <p className="mt-3 font-serif text-xl italic text-fog">Critical thinking for the superintelligence era.</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-fog">A research company working on the problems of the superintelligence era. The Arena is our community training ground — rated ML + core-maths contests measured against a published AI baseline. No job guarantees.</p>
        </div>
        <div className="grid grid-cols-2 gap-x-16 gap-y-3 text-sm sm:flex sm:gap-16">
          <ul className="space-y-1" aria-label="Explore">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="footer-link inline-flex min-h-11 items-center text-fog hover:text-snow">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="space-y-1">
            {site.socials.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noreferrer" className="footer-link inline-flex min-h-11 items-center text-fog hover:text-snow">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <ul className="space-y-1">
            <li>
              <Link href="/privacy/" className="footer-link inline-flex min-h-11 items-center text-fog hover:text-snow">
                Privacy
              </Link>
            </li>
            <li>
              <Link href="/rules/" className="footer-link inline-flex min-h-11 items-center text-fog hover:text-snow">
                Arena rules
              </Link>
            </li>
            <li>
              <Link href="/manifesto/" className="footer-link inline-flex min-h-11 items-center text-fog hover:text-snow">
                Manifesto
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.contact}`} className="footer-link inline-flex min-h-11 items-center text-fog hover:text-snow">
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p aria-hidden="true" className="footer-giant shell mt-16 select-none">thiink.si</p>
      <div className="shell mt-6 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-xs text-fog sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} thiink.si · {site.handle}</span>
        <span>Made by humans, with machines. Not affiliated with any AI lab.</span>
      </div>
    </footer>
  );
}
