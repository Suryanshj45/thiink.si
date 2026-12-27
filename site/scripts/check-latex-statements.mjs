// LaTeX statement guard (2026-12-27 feedback: equations via LaTeX).
// Exercises the shared inline tokenizer + KaTeX exactly as
// ProblemStatement renders them: inline/display maths, currency
// dollars, code spans containing $, invalid LaTeX fallback inputs,
// XSS attempts, wide equations, and safe-link rules. Also asserts
// every statement surface uses the one shared renderer.
import { readFileSync } from "node:fs";
import katex from "katex";
import { parseInline } from "../src/lib/statement-math.mjs";

let fail = 0;
const check = (name, cond) => {
  if (!cond) {
    console.error(`FAIL ${name}`);
    fail++;
  } else console.log(`ok ${name}`);
};
const types = (text) => parseInline(text).map((t) => t.type);
const render = (tex, display = false) =>
  katex.renderToString(tex, {
    displayMode: display,
    throwOnError: true,
    trust: false,
    strict: false,
    maxExpand: 1000,
    maxSize: 12,
  });

// Inline + display, both delimiter families.
check("inline $...$", types("rate $x_i^2$ grows").join() === "text,math,text");
check("inline \\(...\\)", types("rate \\(x_i^2\\) grows").includes("math"));
check("display $$...$$", types("$$\\sum_i x_i \\le C$$").join() === "display");
check("display \\[...\\]", types("\\[\\frac{1}{2}\\]").join() === "display");
check(
  "inline renders MathML",
  render("P(A \\mid B)=\\frac{1}{2}").includes("<math") &&
    render("P(A \\mid B)=\\frac{1}{2}").includes("katex-mathml"),
);
check("display renders katex-display", render("\\sum_{i=1}^n x_i", true).includes("katex-display"));

// Currency / escaped dollars stay prose (Round 1 E transcript T6).
check(
  "currency pair is not maths",
  !types("a Widget is now $40, not $25. Two at $25 each come to $50.").includes("math"),
);
check("escaped dollar literal", parseInline("costs \\$40 total")[0].value === "costs $40 total");
check("unclosed dollar literal", !types("price is $5 today").includes("math"));

// Code spans/DSL stay literal, including $ inside code.
const code = parseInline("submit `PAY 10000; REF $x$` exactly");
check("code span containing $", code.some((t) => t.type === "code" && t.value.includes("$x$")));
check("no maths inside code", !code.some((t) => t.type === "math"));

// Invalid LaTeX: tokenizer keeps source, KaTeX throws -> component
// falls back to mono source (asserted in source check below).
let threw = false;
try {
  render("\\frac{1}");
} catch {
  threw = true;
}
check("invalid LaTeX throws for fallback", threw);
check(
  "invalid LaTeX source preserved",
  parseInline("$\\frac{1}$")[0].source === "$\\frac{1}$",
);

// XSS: raw HTML is text; \href with trust:false cannot inject a link;
// javascript: links are not link tokens.
check("raw HTML stays text", types("<script>alert(1)</script>").join() === "text");
check(
  "href injection neutralised",
  !render("\\href{javascript:alert(1)}{x}").includes("<a "),
);
check(
  "javascript link not a link",
  !types("[click](javascript:alert(1))").includes("link"),
);
check("https link is a link", types("[docs](https://example.com/x)").includes("link"));
check("https image is an image", types("![grid](https://example.com/g.png)").includes("image"));

// Wide equation renders (CSS scroll wrapper asserted below).
const wide = render(
  "\\sum_{i=1}^{n} \\frac{x_i^2 + y_i^2}{\\sqrt{a_i^2+b_i^2}} \\le \\prod_{j=1}^{m} (1+\\epsilon_j)^{k_j}",
  true,
);
check("wide display equation renders", wide.includes("katex-display"));

// One shared renderer on every statement surface; setter preview +
// syntax help present; display scroll + inherit colour in CSS.
const read = (p) => readFileSync(p, "utf8");
for (const surface of [
  "src/components/arena/ProblemView.tsx", // round overview/admin preview + solve room
  "src/app/check/CheckDesk.tsx",
  "src/app/round/set/SetterDesk.tsx",
  "src/components/arena/admin/ProblemReview.tsx",
  "src/components/arena/ProblemForm.tsx", // setter live preview
]) {
  check(`${surface} uses ProblemStatement`, read(surface).includes("ProblemStatement"));
}
const form = read("src/components/arena/ProblemForm.tsx");
check("setter syntax help", form.includes("LaTeX and formatting syntax"));
check("setter live preview", form.includes("Solver preview"));
const stmt = read("src/components/arena/ProblemStatement.tsx");
check("katex css self-hosted import", stmt.includes('import "katex/dist/katex.min.css"'));
check("katex trust false", stmt.includes("trust: false"));
check("invalid fallback mono danger", stmt.includes("Invalid LaTeX"));
const css = read("src/app/globals.css");
check("display maths scrolls", css.includes(".statement-math-display") && css.includes("overflow-x: auto"));
check("maths inherits colour", css.includes(".statement-math .katex") && css.includes("color: inherit"));

if (fail) process.exit(1);
console.log("latex-statements ok");
