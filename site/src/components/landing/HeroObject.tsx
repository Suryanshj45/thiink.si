"use client";

import { useEffect, useRef } from "react";

/**
 * The Euler aperture — thiink's original hero object.
 *
 * A complex-plane instrument rendered as depth, not a picture: twelve
 * tilted rings (the unit circle, extruded), an Euler spiral
 * e^{iθ} winding through them to the point e^{iπ} = −1, and the twin
 * iota pillars standing in the middle — one i human (amber), one i
 * machine (cyan). Pointer moves the viewing angle; scrolling turns
 * the instrument as the hero leaves. Pure canvas, no library, no
 * image asset.
 *
 * Performance/accessibility contract:
 * - DPR capped (1.25 small screens, 1.4 otherwise), ~15 batched paths
 *   per frame, no per-frame allocation in the hot loop.
 * - Pauses when off-screen or the tab is hidden.
 * - prefers-reduced-motion: one static frame, no listeners.
 * - Decorative: aria-hidden; the meaning is in the hero copy.
 */

type Pt = { x: number; y: number; z: number };

const RINGS = 12;
const SEGMENTS = 120;

function mix(a: number[], b: number[], t: number) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t),
  ];
}
const AMBER = [240, 163, 94];
const ROSE = [229, 139, 177];
const CYAN = [103, 207, 227];
function ramp(t: number) {
  const c = t < 0.5 ? mix(AMBER, ROSE, t * 2) : mix(ROSE, CYAN, (t - 0.5) * 2);
  return `rgb(${c[0]} ${c[1]} ${c[2]})`;
}

export function HeroObject({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0;
    let h = 0;
    let raf = 0;
    let running = false;
    let visible = true;
    // Viewing angle: eases toward pointer + scroll targets.
    let yaw = -0.42;
    let pitch = 0.52;
    let targetYaw = yaw;
    let targetPitch = pitch;
    let spin = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, rect.width < 640 ? 1.25 : 1.4);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw(0);
    };

    const project = (p: Pt, cx: number, cy: number, scale: number) => {
      // Rotate around X (pitch) then Y (yaw); weak perspective.
      const cp = Math.cos(pitch);
      const sp = Math.sin(pitch);
      const cyaw = Math.cos(yaw);
      const syaw = Math.sin(yaw);
      const y1 = p.y * cp - p.z * sp;
      const z1 = p.y * sp + p.z * cp;
      const x2 = p.x * cyaw + z1 * syaw;
      const z2 = -p.x * syaw + z1 * cyaw;
      const f = 3.4;
      const s = (f / (f + z2)) * scale;
      return { x: cx + x2 * s, y: cy + y1 * s, z: z2, s };
    };

    const draw = (time: number) => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const cx = w * 0.52;
      const cy = h * 0.5;
      const R = Math.min(w, h) * 0.46;

      // Ambient glow: amber left (human), cyan right (machine).
      for (const [gx, color] of [
        [0.3, "rgb(240 163 94 / 0.13)"],
        [0.74, "rgb(103 207 227 / 0.12)"],
      ] as const) {
        const g = ctx.createRadialGradient(w * gx, cy, 0, w * gx, cy, R * 1.25);
        g.addColorStop(0, color);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Complex-plane axes, faint, behind the rings.
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgb(243 241 236 / 0.14)";
      for (const axis of [
        [{ x: -1.18, y: 0, z: 0 }, { x: 1.18, y: 0, z: 0 }],
        [{ x: 0, y: -1.18, z: 0 }, { x: 0, y: 1.18, z: 0 }],
      ] as Pt[][]) {
        const a = project(axis[0], cx, cy, R);
        const b = project(axis[1], cx, cy, R);
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();
      }

      // Glass disc inside the aperture: translucent depth, specular top.
      ctx.beginPath();
      for (let i = 0; i <= SEGMENTS; i++) {
        const t = (i / SEGMENTS) * Math.PI * 2;
        const p = project({ x: Math.cos(t) * 1.02, y: Math.sin(t) * 1.02, z: 0.42 }, cx, cy, R);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      const glass = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.45, R * 0.1, cx, cy, R * 1.15);
      glass.addColorStop(0, "rgb(243 241 236 / 0.10)");
      glass.addColorStop(0.45, "rgb(103 207 227 / 0.05)");
      glass.addColorStop(0.8, "rgb(229 139 177 / 0.06)");
      glass.addColorStop(1, "rgb(10 11 14 / 0.25)");
      ctx.fillStyle = glass;
      ctx.fill();

      // The rings: unit circle extruded along z, back to front.
      const ringOrder = [...Array(RINGS).keys()].sort((a, b) => b - a);
      for (const k of ringOrder) {
        const radius = 0.3 + (k / (RINGS - 1)) * 0.72;
        const z = ((k / (RINGS - 1)) - 0.5) * 0.85;
        const grad = ctx.createLinearGradient(cx - R, cy, cx + R, cy);
        grad.addColorStop(0, ramp(0));
        grad.addColorStop(0.5, ramp(0.5));
        grad.addColorStop(1, ramp(1));
        ctx.strokeStyle = grad;
        ctx.globalAlpha = 0.16 + (k / RINGS) * 0.5;
        ctx.lineWidth = k === RINGS - 1 ? 2.2 : 1.15;
        ctx.beginPath();
        for (let i = 0; i <= SEGMENTS; i++) {
          const t = (i / SEGMENTS) * Math.PI * 2 + spin * (0.25 + k * 0.012);
          const p = project(
            { x: Math.cos(t) * radius, y: Math.sin(t) * radius, z },
            cx, cy, R,
          );
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();

        // Tick marks on the outermost ring — instrument, not ornament.
        if (k === RINGS - 1) {
          ctx.globalAlpha = 0.55;
          ctx.strokeStyle = "rgb(243 241 236 / 0.7)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          for (let i = 0; i < 72; i++) {
            const t = (i / 72) * Math.PI * 2 + spin * 0.25;
            const inner = i % 6 === 0 ? 0.97 : 1.0;
            const a = project({ x: Math.cos(t) * radius * inner, y: Math.sin(t) * radius * inner, z }, cx, cy, R);
            const b = project({ x: Math.cos(t) * radius * 1.045, y: Math.sin(t) * radius * 1.045, z }, cx, cy, R);
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      // Specular rim light on the front ring.
      ctx.strokeStyle = "rgb(243 241 236 / 0.75)";
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      for (let i = 0; i <= 60; i++) {
        const t = -2.4 + (i / 60) * 1.5 + spin * 0.25;
        const p = project({ x: Math.cos(t) * 1.02, y: Math.sin(t) * 1.02, z: 0.42 }, cx, cy, R);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();

      // Euler spiral e^{iθ}: winds outward through the rings.
      const spiralGrad = ctx.createLinearGradient(cx - R, cy + R * 0.4, cx + R, cy - R * 0.4);
      spiralGrad.addColorStop(0, ramp(0));
      spiralGrad.addColorStop(0.55, ramp(0.55));
      spiralGrad.addColorStop(1, ramp(1));
      ctx.strokeStyle = spiralGrad;
      ctx.lineWidth = 2.4;
      ctx.shadowColor = "rgb(229 139 177 / 0.55)";
      ctx.shadowBlur = 8;
      ctx.beginPath();
      const turns = Math.PI * 4;
      for (let i = 0; i <= 220; i++) {
        const t = (i / 220) * turns + spin * 0.6;
        const r = 0.06 + (i / 220) * 0.92;
        const p = project(
          { x: Math.cos(t) * r, y: Math.sin(t) * r, z: Math.sin(t * 0.5) * 0.34 },
          cx, cy, R,
        );
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;

      // The point e^{iπ} = −1, marked on the spiral's first half-turn.
      const markT = Math.PI + spin * 0.6;
      const mark = project(
        { x: Math.cos(markT) * 0.52, y: Math.sin(markT) * 0.52, z: Math.sin(markT * 0.5) * 0.34 },
        cx, cy, R,
      );
      ctx.fillStyle = "#f3f1ec";
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "600 13px ui-monospace, monospace";
      ctx.fillStyle = "rgb(243 241 236 / 0.85)";
      ctx.fillText("e^iπ = −1", mark.x - 34, mark.y - 16);

      // Twin iota pillars in the foreground, with floor shadow.
      const pillarH = R * 0.78;
      const pillarW = Math.max(10, R * 0.045);
      const gap = pillarW * 2.1;
      const baseY = cy + pillarH / 2;
      const shadow = ctx.createRadialGradient(cx, baseY + 14, 0, cx, baseY + 14, R * 0.42);
      shadow.addColorStop(0, "rgb(0 0 0 / 0.55)");
      shadow.addColorStop(1, "transparent");
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 14, R * 0.42, R * 0.09, 0, 0, Math.PI * 2);
      ctx.fill();
      const pillars: [number, string, string][] = [
        [cx - gap, "#f0a35e", "rgb(240 163 94 / 0.65)"],
        [cx + gap, "#67cfe3", "rgb(103 207 227 / 0.65)"],
      ];
      for (const [px, color, glow] of pillars) {
        ctx.shadowColor = glow;
        ctx.shadowBlur = 16;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(px, cy - pillarH / 2 - pillarW * 1.7, pillarW * 0.52, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(px - pillarW / 2, cy - pillarH / 2, pillarW, pillarH, pillarW / 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      // Orbiting points on the outer ring.
      for (let i = 0; i < 5; i++) {
        const t = spin * (0.7 + i * 0.13) + i * 1.7;
        const p = project(
          { x: Math.cos(t) * 1.02, y: Math.sin(t) * 1.02, z: 0.42 },
          cx, cy, R,
        );
        ctx.fillStyle = ramp(i / 4);
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Axis labels.
      ctx.font = "12px ui-monospace, monospace";
      ctx.fillStyle = "rgb(243 241 236 / 0.5)";
      const re = project({ x: 1.22, y: 0, z: 0 }, cx, cy, R);
      const im = project({ x: 0, y: -1.24, z: 0 }, cx, cy, R);
      ctx.fillText("Re", re.x, re.y);
      ctx.fillText("Im", im.x, im.y);
      void time;
    };

    const frame = (time: number) => {
      if (!running) return;
      spin += 0.0016;
      yaw += (targetYaw - yaw) * 0.045;
      pitch += (targetPitch - pitch) * 0.045;
      draw(time);
      raf = requestAnimationFrame(frame);
    };
    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onPointer = (e: PointerEvent) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      targetYaw = -0.42 + nx * 0.85;
      targetPitch = 0.52 + ny * 0.5;
    };
    const onScroll = () => {
      const p = Math.min(1, window.scrollY / Math.max(1, window.innerHeight));
      targetYaw = -0.42 + p * 1.15;
      canvas.style.transform = `translateY(${p * 7}%) scale(${1 - p * 0.07})`;
      canvas.style.opacity = `${1 - p * 0.35}`;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (reduced) {
      draw(0);
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
