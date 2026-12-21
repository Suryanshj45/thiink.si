"use client";

import { useState, type ReactNode } from "react";

/**
 * Renders a plain-text problem statement the way a contest page should:
 * prose at a readable measure, section headings, case/transcript rows with a
 * mono id gutter, code and answer-format blocks in monospace, scoring as a
 * quiet note. The statement text itself is never altered — this only parses
 * its existing structure (headings, "- " bullets, "C01." / "T1." rows,
 * numbered clauses, indented code) for presentation.
 */

type Block =
  | { kind: "note"; text: string }
  | { kind: "heading"; text: string }
  | { kind: "para"; text: string }
  | { kind: "bullets"; items: string[] }
  | { kind: "rows"; items: { id: string; text: string }[] }
  | { kind: "code"; text: string }
  | { kind: "scoring"; text: string }
  | { kind: "format"; text: string };

const HEADING =
  /^(Grammar|Implementation[^:]*|Clauses[^:]*|Invariants[^:]*|The intent|Taxonomy|Cases|Transcripts|Example[^:]*|Note|Notes):?\s*(.*)$/;
const ROW = /^([A-Z]\d{1,2}|T\d{1,2}|\d{1,2})\.\s+(.+)$/;
const TAXONOMY = /^([0-8])\s+([a-z][a-z ]+ \(.+\))$/;

function parse(statement: string, title?: string): Block[] {
  const blocks: Block[] = [];
  const lines = statement.replace(/\r\n/g, "\n").split("\n");
  let para: string[] = [];
  let firstPara = true;

  const flushPara = () => {
    if (!para.length) return;
    const text = para.join(" ").trim();
    para = [];
    if (!text) return;
    // The statement repeats its own title as the first line; the page header
    // already shows it, so don't print it twice.
    if (firstPara && title && text.replace(/\.$/, "").toLowerCase() === title.toLowerCase()) {
      firstPara = false;
      return;
    }
    firstPara = false;
    if (/^AI-allowed research round\./.test(text)) blocks.push({ kind: "note", text });
    else blocks.push({ kind: "para", text });
  };
  const pushList = (kind: "bullets" | "rows", item: never) => {
    flushPara();
    const last = blocks[blocks.length - 1];
    if (last && last.kind === kind) (last.items as never[]).push(item);
    else blocks.push({ kind, items: [item] } as Block);
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const trimmed = line.trim();
    if (!trimmed) {
      flushPara();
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
    const heading = trimmed.match(HEADING);
    if (heading && trimmed.length < 140) {
      flushPara();
      blocks.push({ kind: "heading", text: heading[1] });
      if (heading[2]) para.push(heading[2]);
      continue;
    }
    if (trimmed.startsWith("- ")) {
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

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h4 className="mt-10 text-sm font-semibold uppercase tracking-[0.08em] text-snow/85 first:mt-0">
      {children}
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
      <pre className="w-full overflow-x-auto rounded-md bg-white/[0.025] px-4 py-3.5 pr-20 font-mono text-[13.5px] leading-7 text-snow/90 contest-scroll">
        {text}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="absolute right-2 top-2 rounded-sm px-2 py-1 font-mono text-[11px] text-fog opacity-0 transition hover:text-snow focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-machine group-hover:opacity-100"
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
    <div className="w-full max-w-[880px] text-[17px] leading-[1.75] text-snow/90">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "note":
            return (
              <p key={i} className="mb-8 border-l border-white/20 pl-4 text-sm leading-6 text-fog">
                {block.text}
              </p>
            );
          case "heading":
            return <SectionHeading key={i}>{block.text}</SectionHeading>;
          case "para":
            return (
              <p key={i} className="mt-5 first:mt-0">
                {block.text}
              </p>
            );
          case "bullets":
            return (
              <ul key={i} className="mt-4 space-y-3">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <span aria-hidden className="mt-[0.72em] size-1 shrink-0 rounded-full bg-fog/60" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "rows":
            return (
              <div key={i} className="mt-4">
                {block.items.length > 10 && (
                  <p className="pb-2 text-[12px] tabular-nums text-fog">{block.items.length} rows</p>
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
                      <span className="min-w-0">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          case "code":
            return <CopyBlock key={i} text={block.text} label="code block" />;
          case "scoring":
            return (
              <div key={i} className="mt-10">
                <SectionHeading>Scoring</SectionHeading>
                <p className="mt-4 text-snow/80">{block.text}</p>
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
