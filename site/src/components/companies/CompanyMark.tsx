// Original thiink typographic marks — deliberately NOT company logos.
// Each loop is identified by a monochrome wordmark in a generic
// typographic voice plus a small abstract geometric glyph. No brand
// colours, no letter tiles, no trade dress is reproduced.
type Glyph = "circle" | "square" | "triangle" | "diamond" | "half" | "bars" | "cross" | "ring";
const MARKS: Record<string, { voice: string; glyph: Glyph; lower?: boolean }> = {
  google:    { voice: "font-sans font-medium tracking-[-0.03em]", glyph: "circle", lower: true },
  meta:      { voice: "font-serif tracking-[-0.01em]", glyph: "ring" },
  amazon:    { voice: "font-sans font-semibold tracking-[-0.02em]", glyph: "half", lower: true },
  microsoft: { voice: "font-sans font-medium tracking-[-0.015em]", glyph: "square" },
  netflix:   { voice: "font-sans font-semibold uppercase tracking-[0.14em]", glyph: "bars" },
  uber:      { voice: "font-sans font-semibold uppercase tracking-[0.08em]", glyph: "cross" },
  airbnb:    { voice: "font-serif italic tracking-[-0.01em]", glyph: "diamond", lower: true },
  openai:    { voice: "font-sans font-semibold tracking-[-0.03em]", glyph: "ring" },
  anthropic: { voice: "font-serif tracking-[0.01em]", glyph: "triangle" },
  apple:     { voice: "font-sans font-normal tracking-[-0.02em]", glyph: "circle" },
  linkedin:  { voice: "font-sans font-semibold tracking-[-0.02em]", glyph: "square", lower: true },
  spotify:   { voice: "font-sans font-medium tracking-[-0.025em]", glyph: "bars", lower: true },
  flipkart:  { voice: "font-serif italic tracking-[-0.01em]", glyph: "half" },
  swiggy:    { voice: "font-sans font-semibold tracking-[-0.02em]", glyph: "diamond", lower: true },
  zomato:    { voice: "font-serif tracking-[-0.01em]", glyph: "circle", lower: true },
  razorpay:  { voice: "font-mono font-medium tracking-[-0.04em]", glyph: "triangle", lower: true },
};

function GlyphMark({ glyph, px }: { glyph: Glyph; px: number }) {
  const s = { width: px, height: px } as const;
  const common = "shrink-0 text-faint";
  switch (glyph) {
    case "square":
      return <svg aria-hidden="true" style={s} viewBox="0 0 16 16" className={common}><rect x="3" y="3" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;
    case "triangle":
      return <svg aria-hidden="true" style={s} viewBox="0 0 16 16" className={common}><path d="M8 3 L13.5 12.5 H2.5 Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>;
    case "diamond":
      return <svg aria-hidden="true" style={s} viewBox="0 0 16 16" className={common}><path d="M8 2.5 L13.5 8 L8 13.5 L2.5 8 Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>;
    case "half":
      return <svg aria-hidden="true" style={s} viewBox="0 0 16 16" className={common}><path d="M3 13 A5.5 5.5 0 0 1 13 13 Z" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" /></svg>;
    case "bars":
      return <svg aria-hidden="true" style={s} viewBox="0 0 16 16" className={common}><path d="M4 3.5 V12.5 M8 3.5 V12.5 M12 3.5 V12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>;
    case "cross":
      return <svg aria-hidden="true" style={s} viewBox="0 0 16 16" className={common}><path d="M8 3 V13 M3 8 H13" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /></svg>;
    case "ring":
      return <svg aria-hidden="true" style={s} viewBox="0 0 16 16" className={common}><circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" /><circle cx="8" cy="8" r="1.3" fill="currentColor" /></svg>;
    default:
      return <svg aria-hidden="true" style={s} viewBox="0 0 16 16" className={common}><circle cx="8" cy="8" r="5" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>;
  }
}

export function CompanyMark({ name, slug, size = "md" }: { name: string; slug?: string; size?: "sm" | "md" | "lg" }) {
  const mark = (slug && MARKS[slug]) || { voice: "font-sans font-semibold tracking-[-0.02em]", glyph: "circle" as Glyph };
  const label = size === "lg" ? "text-4xl" : size === "sm" ? "text-[15px]" : "text-[22px]";
  const px = size === "lg" ? 22 : size === "sm" ? 13 : 16;
  const gap = size === "lg" ? "gap-3" : "gap-2.5";
  return (
    <span role="img" className={`inline-flex items-baseline ${gap}`} aria-label={`${name} (thiink typographic mark, not the company logo)`}>
      <span className="translate-y-[1px]"><GlyphMark glyph={mark.glyph} px={px} /></span>
      <span aria-hidden="true" title={`${name} — thiink typographic mark, not an official logo`}
        className={`${label} ${mark.voice} leading-none text-snow`}>
        {mark.lower ? name.toLowerCase() : name}
      </span>
      <span aria-hidden="true" className="size-1 translate-y-[-2px] rounded-full bg-human/80" />
    </span>
  );
}

export function TrademarkDisclaimer() {
  return (
    <p className="mt-6 text-xs leading-5 text-faint">
      Company names are used in plain text only to identify the interview loops discussed (nominative use).
      The typographic marks are original thiink.si wordmarks, not company logos. All trademarks and trade names
      belong to their respective owners. thiink.si is not affiliated with, sponsored by, or endorsed by any
      company named here.
    </p>
  );
}
