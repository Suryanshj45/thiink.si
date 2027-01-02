import Link from "next/link";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";

const linkClass = "footer-link inline-flex min-h-11 items-center text-fog hover:text-snow";

export function Footer() {
  return (
    <footer className="site-footer border-t border-white/10 py-14">
      <div className="shell flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
        <div>
          <Link href="/" aria-label="thiink.si home" className="inline-flex min-h-11 items-center">
            <Wordmark className="text-3xl" />
          </Link>
          <p className="mt-3 font-serif text-xl italic text-fog">Critical thinking for the superintelligence era.</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-fog">A research company working on the problems of the superintelligence era. The Arena is our community training ground — rated ML + core-maths contests with teaching editorials. No job guarantees.</p>
        </div>
        {/* Explore already carries Manifesto/Rules via site.nav; the
            last column is only what nav doesn't have (Privacy, Contact)
            so nothing is listed twice. */}
        <div className="flex flex-wrap gap-x-14 gap-y-6 text-sm">
          <nav aria-label="Explore">
            <h2 className="sr-only">Explore</h2>
            <ul className="space-y-1">
              {site.nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Follow thiink.si">
            <h2 className="sr-only">Follow thiink.si</h2>
            <ul className="space-y-1">
              {site.socials.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {s.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Privacy and contact">
            <h2 className="sr-only">Privacy and contact</h2>
            <ul className="space-y-1">
              <li>
                <Link href="/privacy/" className={linkClass}>
                  Privacy
                </Link>
              </li>
              <li>
                <a href={`mailto:${site.contact}`} className={linkClass}>
                  Contact
                  <span className="sr-only"> ({site.contact})</span>
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
      <p aria-hidden="true" className="footer-giant shell mt-16 select-none">thiink.si</p>
      <div className="shell mt-6 flex flex-col gap-2 border-t border-white/10 pt-6 font-mono text-xs text-fog sm:flex-row sm:justify-between">
        {/* No build-time year: a static export would keep printing the
            year it was built in. */}
        <span>© thiink.si</span>
        <span>Made by humans, with machines. Not affiliated with any AI lab.</span>
      </div>
    </footer>
  );
}
