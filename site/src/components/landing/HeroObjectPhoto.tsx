"use client";

import { useEffect, useRef, type RefObject } from "react";
import { heroB } from "./hero-data/heroB";
import { heroBSmall } from "./hero-data/heroBSmall";

/**
 * Hero object — photoreal render, not drawn geometry.
 * Suryansh picked B (2026-12-29): complex-plane torus/disc —
 * polished glass torus through a frosted disc, amber Euler-spiral
 * filament, cyan rim light. Sculptural, mathematical, ownable;
 * clean, polished, premium like the reference, without being a
 * lens or literal. Render is on pure black, composited with
 * screen blend so the black falls away into the ink background.
 * Statically imported so the img is in the first HTML paint
 * (fetchPriority high) instead of a lazy chunk waterfall — LCP.
 * Scroll progress + pointer drive a slow parallax turn/scale;
 * reduced motion is a still photograph.
 */
export function HeroObjectPhoto({
  className = "",
  progressRef,
}: {
  className?: string;
  progressRef?: RefObject<number>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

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
  }, [progressRef]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${className}`} data-hero-photo="b" aria-hidden="true">
      <img
        ref={imgRef}
        src={heroB}
        srcSet={`${heroBSmall} 768w, ${heroB} 1280w`}
        sizes="(max-width: 1024px) 100vw, 62vw"
        alt=""
        fetchPriority="high"
        loading="eager"
        decoding="async"
        className="hero-photo-img absolute mix-blend-screen will-change-transform"
      />
    </div>
  );
}
