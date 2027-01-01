// Original thiink monogram tiles — deliberately NOT company logos.
// Distinct abstract initials + colour identify each loop at a glance
// without reproducing any company's trademark, logo or trade dress.
const MARKS: Record<string, { initials: string; bg: string; fg: string; ring: string }> = {
  google:    { initials: "G",  bg: "linear-gradient(135deg,#4285f4,#34a853)", fg: "#fff", ring: "rgba(66,133,244,.45)" },
  meta:      { initials: "M",  bg: "linear-gradient(135deg,#0082fb,#00c6ff)", fg: "#fff", ring: "rgba(0,130,251,.45)" },
  amazon:    { initials: "a",  bg: "linear-gradient(135deg,#ff9900,#e47911)", fg: "#131921", ring: "rgba(255,153,0,.45)" },
  microsoft: { initials: "Ms", bg: "linear-gradient(135deg,#00adef,#0078d4)", fg: "#fff", ring: "rgba(0,173,239,.45)" },
  netflix:   { initials: "N",  bg: "linear-gradient(135deg,#e50914,#831010)", fg: "#fff", ring: "rgba(229,9,20,.45)" },
  uber:      { initials: "U",  bg: "linear-gradient(135deg,#276ef1,#000)", fg: "#fff", ring: "rgba(39,110,241,.5)" },
  airbnb:    { initials: "Ab", bg: "linear-gradient(135deg,#ff5a5f,#e00b41)", fg: "#fff", ring: "rgba(255,90,95,.45)" },
  openai:    { initials: "OA", bg: "linear-gradient(135deg,#10a37f,#0b6e57)", fg: "#fff", ring: "rgba(16,163,127,.45)" },
  anthropic: { initials: "An", bg: "linear-gradient(135deg,#d97757,#b85c38)", fg: "#fff", ring: "rgba(217,119,87,.45)" },
  apple:     { initials: "Ap", bg: "linear-gradient(135deg,#a2aaad,#555)", fg: "#fff", ring: "rgba(162,170,173,.5)" },
  linkedin:  { initials: "in", bg: "linear-gradient(135deg,#0a66c2,#004182)", fg: "#fff", ring: "rgba(10,102,194,.45)" },
  spotify:   { initials: "Sp", bg: "linear-gradient(135deg,#1db954,#148a3c)", fg: "#fff", ring: "rgba(29,185,84,.45)" },
  flipkart:  { initials: "Fk", bg: "linear-gradient(135deg,#2874f0,#ffe500)", fg: "#fff", ring: "rgba(40,116,240,.45)" },
  swiggy:    { initials: "Sw", bg: "linear-gradient(135deg,#fc8019,#e46a0a)", fg: "#fff", ring: "rgba(252,128,25,.45)" },
  zomato:    { initials: "Z",  bg: "linear-gradient(135deg,#e23744,#b81f2d)", fg: "#fff", ring: "rgba(226,55,68,.45)" },
  razorpay:  { initials: "Rz", bg: "linear-gradient(135deg,#3395ff,#0b3d91)", fg: "#fff", ring: "rgba(51,149,255,.45)" },
};

export function CompanyMark({ name, slug, size = "md" }: { name: string; slug?: string; size?: "sm" | "md" | "lg" }) {
  const mark = (slug && MARKS[slug]) || { initials: name.slice(0, 2), bg: "linear-gradient(135deg,#3a3f4a,#23262e)", fg: "#fff", ring: "rgba(255,255,255,.25)" };
  const tile = size === "lg" ? "size-16 rounded-2xl text-2xl" : size === "sm" ? "size-8 rounded-lg text-xs" : "size-11 rounded-xl text-base";
  const label = size === "lg" ? "text-2xl" : size === "sm" ? "text-sm" : "text-lg";
  return (
    <span className="inline-flex items-center gap-3" aria-label={`${name} (thiink monogram, not the company logo)`}>
      <span aria-hidden="true" title={`${name} — thiink monogram, not an official logo`}
        className={`flex ${tile} shrink-0 items-center justify-center font-serif font-semibold tracking-tight`}
        style={{ background: mark.bg, color: mark.fg, boxShadow: `inset 0 1px 0 rgba(255,255,255,.25), 0 0 0 1px ${mark.ring}, 0 8px 20px -10px ${mark.ring}` }}>
        {mark.initials}
      </span>
      <span className={`${label} font-semibold tracking-tight text-snow`}>{name}</span>
    </span>
  );
}

export function TrademarkDisclaimer() {
  return (
    <p className="mt-6 text-xs leading-5 text-faint">
      Company names are used in plain text only to identify the interview loops discussed (nominative use).
      The coloured tiles are original thiink.si monograms, not company logos. All trademarks and trade names
      belong to their respective owners. thiink.si is not affiliated with, sponsored by, or endorsed by any
      company named here.
    </p>
  );
}
