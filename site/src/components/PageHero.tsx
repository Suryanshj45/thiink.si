import type { ReactNode } from "react";
import { SplitWords } from "./Motion";

/**
 * Sitewide page hero (v4 system). One band, three expression levels:
 * - `marketing`: editorial pages (arena, manifesto, rules, privacy) —
 *   big serif type, masked word reveal, restrained ιι watermark.
 * - `medium`: round / standings — same grammar, smaller, status-led.
 * - `work`: solve / set / check / admin — no masked reveal, no motif
 *   theatre; a quiet title block with a one-shot mount fade only, so
 *   nothing moves while someone is solving or administering.
 * The watermark is decorative (aria-hidden, pointer-events none) and
 * every animation collapses under prefers-reduced-motion in globals.css.
 */
export function PageHero({
  eyebrow,
  title,
  lead,
  tone = "marketing",
  id,
  children,
}: {
  eyebrow?: ReactNode;
  title: string;
  lead?: ReactNode;
  tone?: "marketing" | "medium" | "work";
  id?: string;
  children?: ReactNode;
}) {
  if (tone === "work") {
    return (
      <header className="work-hero mount-fade">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 id={id} className="mt-2 break-words text-3xl font-semibold tracking-tight text-snow sm:text-4xl">
          {title}
        </h1>
        {lead && <div className="mt-3 max-w-3xl text-fog">{lead}</div>}
        {children}
      </header>
    );
  }
  return (
    <header className={`page-hero page-hero-${tone}`}>
      <span aria-hidden="true" className="page-hero-iota">
        ιι
      </span>
      <div className="relative">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 id={id} className={tone === "marketing" ? "page-hero-title" : "page-hero-title-medium"}>
          <SplitWords parts={[{ text: title }]} />
        </h1>
        <span aria-hidden="true" className="hero-rule" />
        {lead && <div className="lead mt-6 max-w-2xl">{lead}</div>}
        {children}
      </div>
    </header>
  );
}

/** Status / phase chip in the shared language. Colour is a hint; the
 *  word always carries the meaning. */
export function Chip({
  tone = "neutral",
  children,
}: {
  tone?: "neutral" | "live" | "human" | "machine" | "success" | "danger";
  children: ReactNode;
}) {
  return <span className={`chip chip-${tone}`}>{children}</span>;
}
