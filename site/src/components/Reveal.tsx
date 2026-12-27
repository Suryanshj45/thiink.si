"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * Scroll-reveal wrapper. Content starts transparent (`.reveal` in
 * globals.css), so every path that could leave it invisible-but-tabbable
 * has a fallback that makes it visible:
 * - IntersectionObserver unsupported, or reduced motion: visible at once.
 * - Observer never fires for an element already in the viewport: a timed
 *   viewport check reveals it.
 * - Keyboard focus lands inside before it revealed: focusin reveals it.
 * - Printing: beforeprint / print media query reveals it, so printouts
 *   are never blank.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const element: HTMLDivElement = el;
    let done = false;
    const show = () => {
      if (done) return;
      done = true;
      element.dataset.visible = "true";
      cleanup();
    };

    const printQuery = window.matchMedia("print");
    const onPrintChange = (e: MediaQueryListEvent) => {
      if (e.matches) show();
    };
    // Safety net if the observer never fires (or fires late) for content
    // that is already on screen.
    const fallback = window.setTimeout(() => {
      const rect = element.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < window.innerHeight) show();
    }, 1200);

    const io =
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? undefined
        : new IntersectionObserver(
            ([entry]) => {
              if (entry.isIntersecting) show();
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
          );
    function cleanup() {
      io?.disconnect();
      window.clearTimeout(fallback);
      element.removeEventListener("focusin", show);
      window.removeEventListener("beforeprint", show);
      printQuery.removeEventListener("change", onPrintChange);
    }

    element.addEventListener("focusin", show);
    window.addEventListener("beforeprint", show);
    printQuery.addEventListener("change", onPrintChange);

    if (!io) {
      show();
      return cleanup;
    }
    io.observe(element);
    return cleanup;
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      style={{ "--reveal-delay": `${delay}ms` } as CSSProperties}
    >
      {children}
    </div>
  );
}
