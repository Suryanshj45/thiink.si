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
    <h4 className="mt-6 border-b border-white/10 pb-1.5 text-[13px] font-semibold uppercase tracking-[0.08em] text-snow first:mt-0">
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
    <div className="group relative mt-3">
      <pre className="w-full overflow-x-auto rounded-md border border-white/10 bg-black/50 px-3.5 py-3 pr-20 font-mono text-[13px] leading-relaxed text-snow contest-scroll">
        {text}
      </pre>
      <button
        type="button"
        onClick={copy}
        aria-label={`Copy ${label}`}
        className="absolute right-2 top-2 rounded-sm border border-white/12 bg-ink-2/90 px-2 py-1 font-mono text-[11px] text-fog transition hover:border-white/30 hover:text-snow focus-visible:outline-2 focus-visible:outline-machine"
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
    <div className="w-full text-[15px] leading-[1.68] text-snow/92">
      {blocks.map((block, i) => {
        switch (block.kind) {
          case "note":
            return (
              <p key={i} className="mb-5 border-l-2 border-human/50 bg-human/[0.05] px-3.5 py-2.5 text-[13px] leading-relaxed text-fog">
                {block.text}
              </p>
            );
          case "heading":
            return <SectionHeading key={i}>{block.text}</SectionHeading>;
          case "para":
            return (
              <p key={i} className="mt-4 first:mt-0">
                {block.text}
              </p>
            );
          case "bullets":
            return (
              <ul key={i} className="mt-3 space-y-2">
                {block.items.map((item, j) => (
                  <li key={j} className="flex gap-3">
                    <span aria-hidden className="mt-[0.65em] size-1 shrink-0 rounded-full bg-machine/70" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            );
          case "rows":
            return (
              <div key={i} className="mt-3">
                {block.items.length > 10 && (
                  <p className="pb-1.5 font-mono text-[11px] tabular-nums text-fog/80">{block.items.length} rows</p>
                )}
                <div className="w-full overflow-x-auto rounded-md border border-white/10 contest-scroll">
                  {block.items.map((item, j) => (
                    <div
                      key={j}
                      className={`flex min-w-[32rem] gap-4 px-3.5 py-2 text-[14px] leading-relaxed transition-colors hover:bg-machine/[0.05] ${j % 2 ? "bg-white/[0.025]" : "bg-transparent"} ${j ? "border-t border-white/[0.06]" : ""}`}
                    >
                      <span className="sticky left-0 w-10 shrink-0 bg-ink py-px pr-1 text-right font-mono text-[13px] font-semibold tabular-nums text-machine">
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
              <div key={i} className="mt-6">
                <SectionHeading>Scoring</SectionHeading>
                <p className="mt-3 text-fog">{block.text}</p>
              </div>
            );
          case "format":
            return (
              <div key={i} className="mt-6">
                <SectionHeading>Submission</SectionHeading>
                <CopyBlock text={block.text} label="answer format" />
              </div>
            );
        }
      })}
    </div>
  );
}
