"use client";

import { useEffect } from "react";

/**
 * Hash-link landing repair for the landing page.
 *
 * Arriving at /#curriculum (or #demo/#faq/#join) from another page,
 * the browser scrolls before hydration — but the ladder/honesty
 * pinned scenes only gain their 260–320svh heights when JS sets
 * data-motion, and webfonts swap in after first paint. The target
 * moves hundreds of pixels after the browser has already aimed, so
 * visitors land in the wrong section.
 *
 * Reserve is impossible without JS (reserving pinned heights would
 * leave no-JS visitors with screens of blank space), so instead:
 * once scenes/fonts settle, re-scroll to the hash target — unless
 * the visitor has already started scrolling/typing, in which case
 * we never fight them. Instant (not smooth) so it reads as landing
 * in the right place, not a second journey.
 */
export function AnchorRescroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash === "#top" || hash === "#main") return;
    let id: string;
    try {
      id = decodeURIComponent(hash.slice(1));
    } catch {
      return;
    }
    if (!document.getElementById(id)) return;

    let cancelled = false;
    const cancel = () => {
      cancelled = true;
    };
    const events: (keyof WindowEventMap)[] = ["wheel", "touchmove", "keydown", "pointerdown"];
    events.forEach((e) => window.addEventListener(e, cancel, { passive: true, once: true }));

    const rescroll = () => {
      if (cancelled) return;
      document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    };
    // Next frame (data-motion heights applied), then again after
    // fonts/layout settle. scroll-margin-top on sections reserves
    // space for the fixed overlay nav.
    const raf = requestAnimationFrame(rescroll);
    const timer = window.setTimeout(rescroll, 450);
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (!cancelled) window.setTimeout(rescroll, 50);
      });
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      events.forEach((e) => window.removeEventListener(e, cancel));
    };
  }, []);
  return null;
}
