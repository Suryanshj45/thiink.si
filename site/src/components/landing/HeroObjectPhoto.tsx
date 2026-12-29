"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react";

/**
 * Hero object v9 — photoreal render, not drawn geometry.
 * Suryansh verdict: v8 hairline object looked worse than v7; the
 * reference wins with one clean, polished, premium sculptural
 * object, studio light, negative space, silence. Three original
 * renders on pure black, composited with screen blend so the
 * black falls away into the ink background:
 *   A  Euler aperture — titanium rings, coated glass, spiral
 *   B  Complex-plane torus/disc — sculptural, spiral filament
 *   C  Twin-iota glass monoliths — amber human / cyan machine
 * Default B (most sculptural, least literal). Preview switch:
 * ?hero=a|b|c — for Suryansh's pick; remove once chosen.
 * Scroll progress + pointer drive a slow parallax turn/scale;
 * reduced motion is a still photograph.
 */
type OptionKey = "a" | "b" | "c";

// Renders embedded as base64 WebP text modules (snapshot push is
// UTF-8 only); each option lazy-loads so only the shown one ships.
const LOADERS: Record<OptionKey, () => Promise<{ src: string; small: string }>> = {
  a: async () => ({
    src: (await import("./hero-data/heroA")).heroA,
    small: (await import("./hero-data/heroASmall")).heroASmall,
  }),
  b: async () => ({
    src: (await import("./hero-data/heroB")).heroB,
    small: (await import("./hero-data/heroBSmall")).heroBSmall,
  }),
  c: async () => ({
    src: (await import("./hero-data/heroC")).heroC,
    small: (await import("./hero-data/heroCSmall")).heroCSmall,
  }),
};

export function HeroObjectPhoto({
  className = "",
  progressRef,
}: {
  className?: string;
  progressRef?: RefObject<number>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const option = useSyncExternalStore<OptionKey>(
    () => () => {},
    () => {
      const param = new URLSearchParams(window.location.search).get("hero");
      return param === "a" || param === "c" ? param : "b";
    },
    () => "b",
  );
  const [current, setCurrent] = useState<{ src: string; small: string } | null>(null);
  useEffect(() => {
    let live = true;
    LOADERS[option]().then((data) => {
      if (live) setCurrent(data);
    });
    return () => {
      live = false;
    };
  }, [option]);

  useEffect(() => {
    const wrap = wrapRef.current;
    const img = imgRef.current;
    if (!wrap || !img) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let visible = true;
    let px = 0;
    let py = 0;
    let tx = 0;
    let ty = 0;

    const onPointer = (e: PointerEvent) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 2;
      ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(wrap);
    window.addEventListener("pointermove", onPointer, { passive: true });

    const tick = () => {
      if (visible && !document.hidden) {
        px += (tx - px) * 0.045;
        py += (ty - py) * 0.045;
        const p = progressRef?.current ?? 0;
        // Slow cinematic drift: object turns/scales away as beats advance.
        const scale = 1.04 + p * 0.1;
        const x = px * -14 + p * 46;
        const y = py * -10 - p * 26;
        const rot = px * 1.1 + p * 2.4;
        img.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotate(${rot.toFixed(2)}deg)`;
        img.style.opacity = String(1 - p * 0.22);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
    };
  }, [progressRef, current]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`} data-hero-photo={option} aria-hidden="true">
      {current && (
      <img
        ref={imgRef}
        src={current.src}
        srcSet={`${current.small} 768w, ${current.src} 1280w`}
        sizes="(max-width: 1024px) 100vw, 62vw"
        alt=""
        fetchPriority="high"
        decoding="async"
        className="hero-photo-img absolute mix-blend-screen will-change-transform"
      />
      )}
    </div>
  );
}
