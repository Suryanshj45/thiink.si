"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Pinned scroll scene driver (v6): smoothed scroll progress 0..1
 * written to --sp on the scene element, plus the active segment
 * index for detail panels / counters. Motion is scrubbed to scroll
 * position (reversible), pauses off-screen, and never starts under
 * prefers-reduced-motion — the CSS fallback (static list / snap
 * rail) stays in place and data-motion is never set.
 */
export function useScrollScene<T extends HTMLElement>(segments: number) {
  const ref = useRef<T>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.dataset.motion = "true";
    let raf = 0;
    let running = false;
    let current = 0;
    let lastActive = -1;
    const tick = () => {
      if (!running) return;
      const rect = el.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const target = Math.min(1, Math.max(0, -rect.top / travel));
      current += (target - current) * 0.09;
      if (Math.abs(target - current) < 0.0004) current = target;
      el.style.setProperty("--sp", current.toFixed(4));
      const next = Math.round(current * (segments - 1));
      if (next !== lastActive) {
        lastActive = next;
        setActive(next);
      }
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          running = true;
          raf = requestAnimationFrame(tick);
        } else if (!entry.isIntersecting) {
          running = false;
          cancelAnimationFrame(raf);
        }
      },
      { rootMargin: "20% 0px" },
    );
    io.observe(el);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      delete el.dataset.motion;
    };
  }, [segments]);

  /** Scroll the page so segment `index` is centred in the scene. */
  const jumpTo = useCallback(
    (index: number) => {
      const el = ref.current;
      if (!el) return;
      const travel = Math.max(0, el.offsetHeight - window.innerHeight);
      const top = el.getBoundingClientRect().top + window.scrollY;
      const y = top + (segments <= 1 ? 0 : (index / (segments - 1)) * travel);
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: y, behavior: reduced ? "auto" : "smooth" });
    },
    [segments],
  );

  return { ref, active, jumpTo };
}
