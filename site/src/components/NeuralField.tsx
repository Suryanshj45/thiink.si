"use client";

import { useEffect, useRef } from "react";

const COLORS = ["240,163,94", "103,207,227"] as const;
const BRIDGE = "229,139,177";

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  hx: number;
  hy: number;
  phase: number;
  kind: 0 | 1;
  r: number;
};

function gaussian() {
  const u = 1 - Math.random();
  const v = Math.random();
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
}

export function NeuralField({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -1e4, y: -1e4 };
    let w = 0;
    let h = 0;
    let particles: Particle[] = [];
    let raf = 0;
    let visible = true;
    let last = performance.now();
    let t = 0;

    function seed() {
      const count = Math.round(Math.min(170, Math.max(70, (w * h) / 8500)));
      particles = Array.from({ length: count }, (_, i) => {
        const kind = (i % 2) as 0 | 1;
        const hx = gaussian() * w * 0.14;
        const hy = gaussian() * h * 0.2;
        return {
          x: w / 2 + hx,
          y: h / 2 + hy,
          vx: 0,
          vy: 0,
          hx,
          hy,
          phase: Math.random() * Math.PI * 2,
          kind,
          r: Math.random() * 1.3 + 0.7,
        };
      });
    }

    function resize() {
      const rect = canvas!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = rect.width;
      h = rect.height;
      canvas!.width = Math.round(w * dpr);
      canvas!.height = Math.round(h * dpr);
      ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduceMotion) draw(1);
    }

    function draw(dt: number) {
      t += dt;
      const orbit = t * 0.0035;
      const spread = Math.min(w * 0.2, 320);
      const centers = [
        { x: w / 2 - Math.cos(orbit) * spread, y: h / 2 + Math.sin(orbit) * h * 0.07 },
        { x: w / 2 + Math.cos(orbit) * spread, y: h / 2 - Math.sin(orbit) * h * 0.07 },
      ];
      const linkDist = Math.min(130, Math.max(80, w / 11));
      const linkDist2 = linkDist * linkDist;

      for (const p of particles) {
        const c = centers[p.kind];
        const tx = c.x + p.hx + Math.sin(t * 0.02 + p.phase) * 10;
        const ty = c.y + p.hy + Math.cos(t * 0.017 + p.phase) * 10;
        p.vx += (tx - p.x) * 0.0016 * dt;
        p.vy += (ty - p.y) * 0.0016 * dt;

        const dx = p.x - pointer.x;
        const dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 140 * 140 && d2 > 0.01) {
          const d = Math.sqrt(d2);
          const push = (1 - d / 140) * 0.6 * dt;
          p.vx += (dx / d) * push;
          p.vy += (dy / d) * push;
        }

        const damping = Math.pow(0.92, dt);
        p.vx *= damping;
        p.vy *= damping;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
      }

      ctx!.clearRect(0, 0, w, h);
      ctx!.globalCompositeOperation = "lighter";
      ctx!.lineWidth = 0.7;

      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const d2 = dx * dx + dy * dy;
          if (d2 > linkDist2) continue;
          const strength = 1 - Math.sqrt(d2) / linkDist;
          const bridge = a.kind !== b.kind;
          ctx!.strokeStyle = `rgba(${bridge ? BRIDGE : COLORS[a.kind]},${strength * (bridge ? 0.45 : 0.22)})`;
          ctx!.beginPath();
          ctx!.moveTo(a.x, a.y);
          ctx!.lineTo(b.x, b.y);
          ctx!.stroke();
        }
      }

      for (const p of particles) {
        const color = COLORS[p.kind];
        ctx!.fillStyle = `rgba(${color},0.12)`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r * 4, 0, Math.PI * 2);
        ctx!.fill();
        ctx!.fillStyle = `rgba(${color},0.95)`;
        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fill();
      }
      ctx!.globalCompositeOperation = "source-over";
    }

    function frame(time: number) {
      const dt = Math.min((time - last) / 16.67, 3);
      last = time;
      draw(dt);
      raf = requestAnimationFrame(frame);
    }

    function start() {
      if (reduceMotion || raf || !visible || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      cancelAnimationFrame(raf);
      raf = 0;
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    const onPointerLeave = () => {
      pointer.x = -1e4;
      pointer.y = -1e4;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    resize();
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
