"use client";

import { useEffect, useRef, type CSSProperties } from "react";

/**
 * Landing motion primitives (v4). The reference feel is a scroll film:
 * words rise out of masks, numbers count, equations draw themselves.
 * Everything here is transform/opacity/filter only, fires once via
 * IntersectionObserver, and collapses to the final state under
 * prefers-reduced-motion or without JS-visible fallbacks.
 */

function useVisible<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.dataset.visible = "true";
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.visible = "true";
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.15 },
    );
    io.observe(el);
    const fallback = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < window.innerHeight) el.dataset.visible = "true";
    }, 1400);
    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);
  return ref;
}

export type WordPart = { text: string; className?: string };

/** Headline whose words rise out of overflow masks, staggered. */
export function SplitWords({
  parts,
  className = "",
  delay = 0,
}: {
  parts: WordPart[];
  className?: string;
  delay?: number;
}) {
  const ref = useVisible<HTMLSpanElement>();
  const label = parts.map((p) => p.text).join(" ");
  let index = 0;
  return (
    <span ref={ref} className={`split-words ${className}`}>
      {/* aria-label on a generic span is ignored by screen readers, and the
          visual words below are aria-hidden — carry the text in sr-only. */}
      <span className="sr-only">{label}</span>
      {parts.map((part, pi) => (
        <span key={pi} className={part.className} aria-hidden="true">
          {part.text.split(" ").map((word, wi) => {
            const i = index++;
            return (
              <span key={wi} className="split-mask">
                <span
                  className="split-word"
                  style={{ "--word-delay": `${delay + i * 55}ms` } as CSSProperties}
                >
                  {word}
                </span>
                {wi < part.text.split(" ").length - 1 ? "\u00A0" : pi < parts.length - 1 ? "\u00A0" : ""}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}

/** Number that counts up with an expo ease when it enters the viewport. */
export function CountUp({
  to,
  className = "",
  duration = 1800,
}: {
  to: number;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const format = (n: number) => Math.round(n).toLocaleString("en-IN");
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      el.textContent = format(to);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(2, -10 * t);
          el.textContent = format(to * eased);
          if (t < 1) raf = requestAnimationFrame(tick);
          else el.textContent = format(to);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, duration]);
  return (
    <span ref={ref} className={className}>
      {to.toLocaleString("en-IN")}
    </span>
  );
}

/** Euler identity that draws itself: symbols stagger in, rule strokes. */
export function EquationDraw({ className = "" }: { className?: string }) {
  const ref = useVisible<HTMLSpanElement>();
  const symbols = [
    { node: "e", cls: "" },
    { node: <sup className="text-human">iπ</sup>, cls: "" },
    { node: "+", cls: "equation-op" },
    { node: "1", cls: "" },
    { node: "=", cls: "equation-op" },
    { node: "0", cls: "" },
  ];
  return (
    <span ref={ref} className={`equation-draw ${className}`}>
      <span className="sr-only">Euler&apos;s identity: e to the power i pi, plus 1, equals 0.</span>
      <span aria-hidden="true">
        {symbols.map((s, i) => (
          <span
            key={i}
            className={`equation-symbol ${s.cls}`}
            style={{ "--word-delay": `${i * 130}ms` } as CSSProperties}
          >
            {s.node}
            {i < symbols.length - 1 ? "\u00A0" : ""}
          </span>
        ))}
      </span>
      <svg className="equation-rule" viewBox="0 0 600 8" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="equation-gradient" x1="0" x2="1">
            <stop offset="0%" stopColor="#f0a35e" />
            <stop offset="52%" stopColor="#e58bb1" />
            <stop offset="100%" stopColor="#67cfe3" />
          </linearGradient>
        </defs>
        <path d="M2 4 H598" stroke="url(#equation-gradient)" strokeWidth="3" strokeLinecap="round" fill="none" />
      </svg>
    </span>
  );
}
