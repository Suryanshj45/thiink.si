/**
 * Inline tokenizer for problem statements.
 *
 * Statements are plain text with three deliberate markup layers, in
 * priority order: `code spans` (literal, mono), LaTeX maths
 * ($...$, $$...$$, \(...\), \[...\]) and safe https links/images.
 * Everything else is literal text — raw HTML is never interpreted.
 *
 * Currency guard: an opening $ may not be followed by whitespace and a
 * closing $ may not be preceded by whitespace or followed by a digit,
 * so "a Widget is now $40, not $25" stays prose. Setters can always
 * force a literal dollar with \$.
 *
 * Token: { type: "text"|"code"|"math"|"display"|"link"|"image",
 *          value: string, source?: string, href?: string }
 * `source` is the exact source slice (for graceful invalid-LaTeX
 * fallback); `value` is the inner content.
 */

const SAFE_URL = /^https?:\/\/[^\s)]+$/i;

function isSpace(ch) {
  return ch === undefined || /\s/.test(ch);
}

/** Find a closing delimiter that satisfies the maths boundary rules. */
function findClose(text, from, close, { dollar = false } = {}) {
  let i = from;
  for (;;) {
    const idx = text.indexOf(close, i);
    if (idx === -1) return -1;
    const inner = text.slice(from, idx);
    const after = text[idx + close.length];
    const ok =
      inner.trim().length > 0 &&
      !inner.includes("\n\n") &&
      (!dollar ||
        (!isSpace(inner[inner.length - 1]) &&
          !(after !== undefined && /\d/.test(after)) &&
          // A second currency amount inside means this was prose:
          // "$40, not $25" — inner "40, not " already fails the
          // trailing-space rule; "$40 and $25" fails it too.
          !/\$\d/.test(inner)));
    if (ok) return idx;
    i = idx + close.length;
  }
}

export function parseInline(text) {
  const tokens = [];
  let buf = "";
  const flush = () => {
    if (buf) tokens.push({ type: "text", value: buf });
    buf = "";
  };
  const push = (token) => {
    flush();
    tokens.push(token);
  };

  let i = 0;
  while (i < text.length) {
    const ch = text[i];
    const rest = text.slice(i);

    // Escaped literals: \$ \` \\( \\[ stay literal text.
    if (ch === "\\" && (rest[1] === "$" || rest[1] === "`")) {
      buf += rest[1];
      i += 2;
      continue;
    }

    // Code span: `...` or ``...`` — literal, may contain $ and \.
    if (ch === "`") {
      const ticks = rest.match(/^`+/)[0];
      const close = text.indexOf(ticks, i + ticks.length);
      if (close !== -1 && close > i + ticks.length) {
        push({
          type: "code",
          value: text.slice(i + ticks.length, close),
          source: text.slice(i, close + ticks.length),
        });
        i = close + ticks.length;
        continue;
      }
      buf += ticks;
      i += ticks.length;
      continue;
    }

    // Display maths: $$...$$ or \[...\]
    if (rest.startsWith("$$") || rest.startsWith("\\[")) {
      const open = rest.startsWith("$$") ? "$$" : "\\[";
      const close = open === "$$" ? "$$" : "\\]";
      const end = findClose(text, i + open.length, close);
      if (end !== -1) {
        push({
          type: "display",
          value: text.slice(i + open.length, end).trim(),
          source: text.slice(i, end + close.length),
        });
        i = end + close.length;
        continue;
      }
      buf += open;
      i += open.length;
      continue;
    }

    // Inline maths: \(...\)
    if (rest.startsWith("\\(")) {
      const end = findClose(text, i + 2, "\\)");
      if (end !== -1) {
        push({
          type: "math",
          value: text.slice(i + 2, end).trim(),
          source: text.slice(i, end + 2),
        });
        i = end + 2;
        continue;
      }
      buf += "\\(";
      i += 2;
      continue;
    }

    // Inline maths: $...$ with currency boundary rules.
    if (ch === "$" && !isSpace(rest[1])) {
      const end = findClose(text, i + 1, "$", { dollar: true });
      if (end !== -1) {
        push({
          type: "math",
          value: text.slice(i + 1, end),
          source: text.slice(i, end + 1),
        });
        i = end + 1;
        continue;
      }
      buf += ch;
      i += 1;
      continue;
    }

    // Image ![alt](https://...) and link [label](https://...).
    // Only http(s) URLs; anything else stays literal text.
    const linkMatch = rest.match(/^(!?)\[([^\]\n]*)\]\(([^)\s]+)\)/);
    if (linkMatch && SAFE_URL.test(linkMatch[3])) {
      push({
        type: linkMatch[1] ? "image" : "link",
        value: linkMatch[2],
        href: linkMatch[3],
        source: linkMatch[0],
      });
      i += linkMatch[0].length;
      continue;
    }

    buf += ch;
    i += 1;
  }
  flush();
  return tokens;
}

/** True when a whole block is one display equation. */
export function isDisplayMath(text) {
  const tokens = parseInline(text.trim());
  return tokens.length === 1 && tokens[0].type === "display";
}
