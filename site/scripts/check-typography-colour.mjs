// Typography + colour system guard (2026-12-27 feedback pass).
// Fails if text tokens drop below WCAG AA on the surfaces they sit on,
// if dim alpha-white text or sub-13px labels creep back, or if the
// signature gradient spreads beyond hero/final-CTA/glyph.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const css = readFileSync("src/app/globals.css", "utf8");
const token = (name) => {
  const m = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-f]{6})`, "i"));
  if (!m) throw new Error(`missing token --color-${name}`);
  return m[1];
};
const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
};
let fail = 0;
for (const bg of ["ink", "ink-2", "surface"]) {
  for (const fg of ["snow", "fog", "mist", "human", "human-2", "bloom", "machine", "machine-2", "success", "danger"]) {
    const r = ratio(token(fg), token(bg));
    if (r < 7) { console.error(`${fg} on ${bg}: ${r.toFixed(2)}:1 < 7:1 (AAA)`); fail++; }
  }
  const r = ratio(token("faint"), token(bg));
  if (r < 4.5) { console.error(`faint on ${bg}: ${r.toFixed(2)}:1 < 4.5:1 (AA)`); fail++; }
}
const files = [];
const walk = (d) => { for (const e of readdirSync(d)) { const p = join(d, e); if (statSync(p).isDirectory()) walk(p); else if (p.endsWith(".tsx")) files.push(p); } };
walk("src");
let duo = 0;
for (const f of files) {
  const s = readFileSync(f, "utf8");
  duo += (s.match(/text-duo/g) || []).length;
  for (const bad of [/text-white\/(20|30|35|40|45)\b/, /text-\[(10|11|12)px\]/, /text-shadow/]) {
    if (bad.test(s)) { console.error(`${f}: banned pattern ${bad}`); fail++; }
  }
}
if (duo > 4) { console.error(`text-duo used ${duo}x; signature gradient budget is 4`); fail++; }
if (fail) process.exit(1);
console.log(`typography-colour ok: all text tokens >=7:1 (faint >=4.5:1), text-duo x${duo}`);
