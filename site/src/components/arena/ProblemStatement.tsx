"use client";

import { useMemo, useState, type ReactNode } from "react";
import katex from "katex";
import "katex/dist/katex.min.css";
import { parseInline } from "@/lib/statement-math.mjs";

type InlineToken = ReturnType<typeof parseInline>[number];

/**
 * The one shared statement renderer: round overview / organizer
 * preview, solve room, checker desk, setter desk, admin problem
 * review and the setter form's live preview all render through here,
 * so a statement looks identical in every role and state.
 *
 * Statements are plain text plus deliberate markup:
 *   $...$ / \(...\)        inline LaTeX maths (KaTeX, self-hosted)
 *   $$...$$ / \[...\]      display LaTeX maths
 *   `...`                  literal code span (DSL tokens stay mono)
 *   ``` fenced blocks      literal code block with copy button
 *   [label](https://...)   safe link; ![alt](https://...) image
 *   \$                     literal dollar (currency)
 * Raw HTML is never interpreted. Invalid LaTeX degrades to its
 * source in mono danger colour instead of crashing the page.
 * Block structure (headings, "- " bullets, "C01."/"T1." rows,
 * numbered clauses, indented code) is parsed as before.
 */

type Block =
  | { kind: "note"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "para"; text: string }
  | { kind: "bullets"; items: string[] }
  | { kind: "rows"; items: { id: string; text: string }[] }
  | { kind: "code"; text: string }
  | { kind: "table"; head: string[]; rows: string[][] }
  | { kind: "display"; text: string }
  | { kind: "scoring"; text: string }
  | { kind: "format"; text: string };

const HEADING =
  /^(Grammar|Implementation[^:]*|Clauses[^:]*|Invariants[^:]*|The intent|Taxonomy|Cases|Transcripts|Example[^:]*|Note|Notes):?\s*(.*)$/;
const MD_HEADING = /^#{1,4}\s+(.+)$/;
const ROW = /^([A-Z]\d{1,2}|T\d{1,2}|\d{1,2})[.:]\s+(.+)$/;
const TAXONOMY = /^([0-8])\s+([a-z][a-z ]+ \(.+\))$/;

function parse(statement: string, title?: string): Block[] {
  const blocks: Block[] = [];
  const lines = statement.replace(/\r\n/g, "\n").split("\n");
  let para: string[] = [];
  let paraIndex = 0;

  const flushPara = () => {
    if (!para.length) return;
    const text = para.join(" ").trim();
    para = [];
    if (!text) return;
    // The statement repeats its own title as the first line; the page header
    // already shows it, so don't print it twice.
    paraIndex++;
    // Title may follow the AI-allowed note paragraph.
    if (paraIndex <= 2 && title && text.replace(/\.$/, "").toLowerCase() === title.toLowerCase()) {
      return;
    }
    if (/^AI-allowed (research|ML) round\./.test(text)) blocks.push({ kind: "note", text });
    else blocks.push({ kind: "para", text });
  };
  const pushList = (kind: "bullets" | "rows", item: never) => {
    flushPara();
    const last = blocks[blocks.length - 1];
    if (last && last.kind === kind) (last.items as never[]).push(item);
    else blocks.push({ kind, items: [item] } as Block);
  };

  for (let n = 0; n < lines.length; n++) {
    const raw = lines[n];
    const line = raw.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) {
      flushPara();
      continue;
    }
    // Fenced code block: literal until the closing fence.
    if (/^```/.test(trimmed)) {
      flushPara();
      const body: string[] = [];
      n++;
      while (n < lines.length && !/^```/.test(lines[n].trim())) {
        body.push(lines[n].replace(/\s+$/, ""));
        n++;
      }
      blocks.push({ kind: "code", text: body.join("\n") });
      continue;
    }
    // Display maths block, possibly spanning lines: $$ ... $$ or \[ ... \]
    if (trimmed.startsWith("$$") || trimmed.startsWith("\\[")) {
      const close = trimmed.startsWith("$$") ? "$$" : "\\]";
      let text = trimmed;
      while (!text.slice(2).includes(close) && n + 1 < lines.length) {
        n++;
        text += `\n${lines[n].trim()}`;
      }
      if (text.slice(2).includes(close)) {
        flushPara();
        blocks.push({ kind: "display", text });
        continue;
      }
      // Unclosed: fall through and treat as ordinary prose.
    }
    // Markdown pipe table: header row, --- separator, body rows.
    if (trimmed.startsWith("|") && n + 1 < lines.length && /^\|[\s:|-]+\|$/.test(lines[n + 1].trim())) {
      flushPara();
      const cells = (row: string) =>
        row.trim().replace(/^\||\|$/g, "").split("|").map((c) => c.trim());
      const head = cells(trimmed);
      const rows: string[][] = [];
      n += 2;
      while (n < lines.length && lines[n].trim().startsWith("|")) {
        rows.push(cells(lines[n]));
        n++;
      }
      n--;
      blocks.push({ kind: "table", head, rows });
      continue;
    }
    if (/^ {2,}\S/.test(line)) {
      flushPara();
      const last = blocks[blocks.length - 1];
      if (last && last.kind === "code") last.text += `\n${line.trim()}`;
      else blocks.push({ kind: "code", text: line.trim() });
      continue;
    }
    const scoring = trimmed.match(/^Scoring:\s*(.*)$/);
    if (scoring) {
      flushPara();
      blocks.push({ kind: "scoring", text: scoring[1] });
      continue;
    }
    const format = trimmed.match(/^Answer format:\s*(.*)$/);
    if (format) {
      flushPara();
      blocks.push({ kind: "format", text: format[1] });
      continue;
    }
    const mdHeading = trimmed.match(MD_HEADING);
    if (mdHeading) {
      flushPara();
      blocks.push({ kind: "heading", text: mdHeading[1] });
      continue;
    }
    const heading = trimmed.match(HEADING);
    if (heading && trimmed.length < 140) {
      flushPara();
      blocks.push({ kind: "heading", text: heading[1] });
      if (heading[2]) para.push(heading[2]);
      continue;
    }
    if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
      pushList("bullets", trimmed.slice(2) as never);
      continue;
    }
    const row = trimmed.match(ROW) ?? trimmed.match(TAXONOMY);
    if (row) {
      pushList("rows", { id: row[1], text: row[2] } as never);
      continue;
    }
    para.push(trimmed);
  }
  flushPara();
  return blocks;
}

/** KaTeX render with graceful fallback. trust:false means \href,
 *  \htmlClass etc. can never inject markup; KaTeX escapes the rest.
 *  Output includes MathML for screen readers. */
function MathSpan({ tex, source, display }: { tex: string; source: string; display?: boolean }) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(tex, {
        displayMode: Boolean(display),
        throwOnError: true,
        trust: false,
        strict: false,
        maxExpand: 1000,
        maxSize: 12,
      });
    } catch {
      return null;
    }
  }, [tex, display]);
  if (html === null) {
    return (
      <code
        className="rounded-sm bg-danger/10 px-1 font-mono text-[0.92em] text-danger"
        title="This LaTeX could not be rendered — check the syntax"
        aria-label={`Invalid LaTeX: ${source}`}
      >
        {source}
      </code>
    );
  }
  if (display) {
    return (
      <div
        className="statement-math-display contest-scroll"
        // KaTeX output only, rendered above with trust:false.
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }
  return (
    <span
      className="statement-math"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function Inline({ text }: { text: string }) {
  const tokens = parseInline(text);
  return (
    <>
      {tokens.map((token: InlineToken, i: number) => {
        switch (token.type) {
          case "code":
            return (
              <code
                key={i}
                className="rounded-sm bg-white/[0.05] px-1 py-px font-mono text-[0.92em] text-snow"
              >
                {token.value}
              </code>
            );
          case "math":
            return <MathSpan key={i} tex={token.value} source={token.source ?? token.value} />;
          case "display":
            return (
              <MathSpan key={i} tex={token.value} source={token.source ?? token.value} display />
            );
          case "link":
            return (
              <a
                key={i}
                href={token.href}
                target="_blank"
                rel="noreferrer noopener"
                className="text-machine underline decoration-machine/40 underline-offset-4 hover:decoration-machine"
              >
                {token.value || token.href}
              </a>
            );
          case "image":
            return (
              // Statement images are setter-supplied https URLs with alt text.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                key={i}
                src={token.href}
                alt={token.value}
                loading="lazy"
                className="my-4 max-w-full rounded-md border border-white/10"
              />
            );
          default:
            return <span key={i}>{token.value}</span>;
        }
      })}
    </>
  );
}

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h4 className="mt-10 text-sm font-semibold uppercase tracking-[0.08em] text-snow/85 first:mt-0">
      <Inline text={String(children)} />
    </h4>
  );
}

function CopyBlock({ text, label }: { text: string; label: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }
  return (
    <div className="group relative mt-4">
      <pre className="w-full overflow-x-auto rounded-md bg-white/[0.025] px-4 py-3.5 pr-20 font-mono text-sm leading-7 text-snow/95 contest-scroll">
        {text}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="absolute right-2 top-2 rounded-sm px-2 py-1 font-mono text-xs text-fog opacity-0 transition hover:text-snow focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-machine group-hover:opacity-100"
      >
        {copied ? "Copied ✓" : "Copy"}
      </button>
      <span aria-live="polite" className="sr-only">{copied ? `${label} copied` : ""}</span>
    </div>
  );
}

export function ProblemStatement({ statement, title }: { statement: string; title?: string }) {
  const blocks = parse(statement, title);
  return (
    <div className="w-full max-w-[880px] text-[1.0625rem] leading-[1.8] text-snow/95">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "note":
            return (
              <p key={i} className="mb-8 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
                <Inline text={block.text} />
              </p>
            );
          case "heading":
            return <SectionHeading key={i}>{block.text}</SectionHeading>;
          case "para":
            return (
              <p key={i} className="mt-5 first:mt-0">
                <Inline text={block.text} />
              </p>
            );
          case "display": {
            const tokens = parseInline(block.text);
            const token = tokens.find((t) => t.type === "display");
            return token ? (
              <div key={i} className="mt-6">
                <MathSpan tex={token.value} source={token.source ?? block.text} display />
              </div>
            ) : (
              <p key={i} className="mt-5">
                <Inline text={block.text} />
              </p>
            );
          }
          case "bullets":
            return (
              <ul key={i} className="mt-4 space-y-3">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <span aria-hidden className="mt-[0.72em] size-1 shrink-0 rounded-full bg-fog/60" />
                    <span className="min-w-0">
                      <Inline text={item} />
                    </span>
                  </li>
                ))}
              </ul>
            );
          case "rows":
            return (
              <div key={i} className="mt-4">
                {block.items.length > 10 && (
                  <p className="pb-2 text-xs tabular-nums text-fog">{block.items.length} rows</p>
                )}
                <div className="w-full overflow-x-auto contest-scroll">
                  {block.items.map((item, j) => (
                    <div
                      key={j}
                      className={`flex min-w-[30rem] gap-5 px-2 py-3 text-[15px] leading-7 ${j % 2 ? "bg-white/[0.015]" : "bg-transparent"}`}
                    >
                      <span className="sticky left-0 w-12 shrink-0 bg-ink py-px pr-2 text-right font-mono text-[13px] tabular-nums text-fog">
                        {item.id}
                      </span>
                      <span className="min-w-0">
                        <Inline text={item.text} />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "table":
            return (
              <div key={i} className="mt-5 w-full overflow-x-auto contest-scroll">
                <table className="w-full min-w-[26rem] border-collapse text-[15px] leading-7">
                  <thead>
                    <tr>
                      {block.head.map((cell, j) => (
                        <th
                          key={j}
                          className="border-b border-white/20 px-3 py-2 text-left font-semibold text-snow"
                        >
                          <Inline text={cell} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr key={j} className={j % 2 ? "bg-white/[0.015]" : undefined}>
                        {row.map((cell, k) => (
                          <td key={k} className="border-b border-white/[0.07] px-3 py-2 tabular-nums">
                            <Inline text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "table":
            return (
              <div key={i} className="mt-5 w-full overflow-x-auto contest-scroll">
                <table className="w-full min-w-[26rem] border-collapse text-[15px] leading-7">
                  <thead>
                    <tr>
                      {block.head.map((cell, j) => (
                        <th
                          key={j}
                          className="border-b border-white/20 px-3 py-2 text-left font-semibold text-snow"
                        >
                          <Inline text={cell} />
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, j) => (
                      <tr key={j} className={j % 2 ? "bg-white/[0.015]" : undefined}>
                        {row.map((cell, k) => (
                          <td key={k} className="border-b border-white/[0.07] px-3 py-2 tabular-nums">
                            <Inline text={cell} />
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          case "code":
            return <CopyBlock key={i} text={block.text} label="code block" />;
          case "scoring":
            return (
              <div key={i} className="mt-10">
                <SectionHeading>Scoring</SectionHeading>
                <p className="mt-4 text-snow/80">
                  <Inline text={block.text} />
                </p>
              </div>
            );
          case "format":
            return (
              <div key={i} className="mt-10">
                <SectionHeading>Submission</SectionHeading>
                <CopyBlock text={block.text} label="answer format" />
              </div>
            );
        }
      })}
    </div>
  );
}
