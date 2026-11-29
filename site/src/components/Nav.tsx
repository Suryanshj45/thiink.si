import Link from "next/link";
import { site } from "@/content/site";
import { Wordmark } from "./Wordmark";

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-ink/60 py-2.5 pl-5 pr-2.5 shadow-[0_10px_40px_-10px_rgb(0_0_0/0.6)] backdrop-blur-xl"
      >
        <Link href="/" className="text-xl">
          <Wordmark />
        </Link>
        <ul className="hidden items-center gap-8 text-sm text-fog md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="transition-colors hover:text-snow">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/#join"
          className="rounded-full bg-snow px-4 py-2 text-sm font-medium text-ink transition hover:bg-white"
        >
          Join free
        </Link>
      </nav>
    </header>
  );
}
