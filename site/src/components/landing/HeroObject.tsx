"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { HeroObjectGL } from "./HeroObjectGL";

/**
 * The complex plane, drawn in light — thiink's hero object (v8).
 *
 * Redesigned after Suryansh's verdict on the v6 instrument: thick
 * metal bands and solid glass pillars read old and toy-like
 * against the site's quiet serif type. What remains is minimal and
 * mathematical: hairline glass rings at varied depth, one faint
 * glass disc carrying the Euler spiral e^{iθ} as a fine filament to
 * the marked point e^{iπ} = −1, hairline Re/Im axes, a tilted orbit
 * ring, and the twin iota as two vertical light traces — amber
 * human, cyan machine — each ending in a point of light, not a
 * block. Pointer moves the viewing angle; scrolling lifts the rings
 * apart as the hero leaves. Pure canvas here; WebGL is primary.
 *
 * Performance/accessibility contract:
 * - DPR capped (1.25 small screens, 1.4 otherwise); redraws throttled
 *   to ~30fps (the motion is slow; this halves paint cost).
 * - Pauses when off-screen or the tab is hidden.
 * - prefers-reduced-motion: one static frame, no listeners.
 * - Decorative: aria-hidden; the meaning is in the hero copy.
 */

type Pt = { x: number; y: number; z: number };
type RGB = [number, number, number];

const SEGMENTS = 128;
const AMBER: RGB = [235, 173, 117];
const ROSE: RGB = [224, 158, 184];
const CYAN: RGB = [133, 209, 224];
const SNOW: RGB = [243, 241, 236];

/** Hairline rings, back to front: radius and depth. */
const RINGS = [
  { r: 0.3, z: -0.34 },
  { r: 0.46, z: -0.2 },
  { r: 0.62, z: -0.07 },
  { r: 0.78, z: 0.07 },
  { r: 0.93, z: 0.2 },
  { r: 1.06, z: 0.34 },
] as const;

function mix(a: RGB, b: RGB, t: number): RGB {
  return [
    a[0] + (b[0] - a[0]) * t,
    a[1] + (b[1] - a[1]) * t,
    a[2] + (b[2] - a[2]) * t,
  ];
}
function css(c: RGB, alpha = 1) {
  return `rgb(${Math.round(c[0])} ${Math.round(c[1])} ${Math.round(c[2])} / ${alpha})`;
}
/** Amber on the human (left) side, cyan on the machine (right) side. */
function ramp(u: number): RGB {
  return u < 0.5 ? mix(AMBER, ROSE, u * 2) : mix(ROSE, CYAN, (u - 0.5) * 2);
}

function CanvasHeroObject({ className = "", progressRef }: { className?: string; progressRef?: RefObject<number> }) {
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
    let lastDraw = 0;
    // Near-frontal, slight tilt: a plane of light, not a lens barrel.
    let yaw = -0.34;
    let pitch = 0.36;
    let targetYaw = yaw;
    let targetPitch = pitch;
    let pointerYaw = 0;
    let pointerPitch = 0;
    let spin = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, rect.width < 640 ? 1.25 : 1.4);
      w = rect.width;
      h = rect.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) draw();
    };

    const project = (p: Pt, cx: number, cy: number, scale: number) => {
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
      return { x: cx + x2 * s, y: cy - y1 * s, z: z2, s };
    };

    const draw = () => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      const wide = w >= 1024;
      const mid = !wide && w >= 640;
      const cx = wide ? w * 0.735 : mid ? w * 0.62 : w * 0.58;
      const cy = wide ? h * 0.52 : mid ? h * 0.27 : h * 0.2;
      const R = wide ? Math.min(h * 0.47, w * 0.295) : mid ? w * 0.42 : w * 0.5;
      const light = -2.3 + yaw * 0.55;
      const sceneP = progressRef?.current ?? 0;
      const explode = sceneP * sceneP * (3 - 2 * sceneP);
      const Z = (z: number) => z * (1 + explode * 1.7);
      const at = (t: number, r: number, z: number) =>
        project({ x: Math.cos(t) * r, y: Math.sin(t) * r, z }, cx, cy, R);
      const ringPath = (r: number, z: number) => {
        ctx.beginPath();
        for (let i = 0; i <= SEGMENTS; i++) {
          const p = at((i / SEGMENTS) * Math.PI * 2, r, z);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
      };

      // Ambient glow: amber left (human), cyan right (machine), quiet.
      for (const [gx, color] of [
        [0.34, "rgb(235 173 117 / 0.055)"],
        [0.72, "rgb(133 209 224 / 0.05)"],
      ] as const) {
        const g = ctx.createRadialGradient(w * gx, cy, 0, w * gx, cy, R * 1.35);
        g.addColorStop(0, color);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }
      // Soft shadow beneath the plane.
      const shadow = ctx.createRadialGradient(cx, cy + R * 0.98, 0, cx, cy + R * 0.98, R * 0.9);
      shadow.addColorStop(0, "rgb(0 0 0 / 0.5)");
      shadow.addColorStop(1, "transparent");
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.ellipse(cx, cy + R * 0.98, R * 0.9, R * 0.13, 0, 0, Math.PI * 2);
      ctx.fill();

      // Glass disc: near-invisible, a diagonal sheen where light lands.
      ringPath(0.94, Z(-0.46) - explode * 0.34);
      const glass = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.42, R * 0.08, cx, cy, R * 1.05);
      glass.addColorStop(0, "rgb(52 60 74 / 0.22)");
      glass.addColorStop(0.5, "rgb(24 28 38 / 0.14)");
      glass.addColorStop(1, "rgb(12 14 20 / 0.1)");
      ctx.fillStyle = glass;
      ctx.fill();
      ctx.save();
      ringPath(0.94, Z(-0.46) - explode * 0.34);
      ctx.clip();
      const sheen = ctx.createLinearGradient(cx - R, cy - R, cx + R * 0.5, cy + R);
      sheen.addColorStop(0.3, "transparent");
      sheen.addColorStop(0.47, "rgb(243 241 236 / 0.09)");
      sheen.addColorStop(0.55, "rgb(133 209 224 / 0.05)");
      sheen.addColorStop(0.68, "transparent");
      ctx.fillStyle = sheen;
      ctx.fillRect(cx - R * 1.2, cy - R * 1.2, R * 2.4, R * 2.4);
      ctx.restore();

      // Euler spiral e^{iθ} on the glass: fine filament, three turns,
      // amber to cyan, e^{iπ} = −1 marked at the first half-turn.
      const spiralZ = Z(-0.44) - explode * 0.34;
      const spiralPt = (theta: number) => {
        const r = 0.06 + 0.115 * theta;
        const t = theta + spin * 0.35;
        return project({ x: Math.cos(t) * r, y: Math.sin(t) * r, z: spiralZ }, cx, cy, R);
      };
      ctx.lineCap = "round";
      for (const [width, alpha] of [[3.5, 0.07], [1.2, 0.72]] as const) {
        for (let i = 0; i < 160; i++) {
          const u0 = i / 160;
          const u1 = (i + 1) / 160;
          const p0 = spiralPt(u0 * Math.PI * 6);
          const p1 = spiralPt(u1 * Math.PI * 6);
          ctx.strokeStyle = css(ramp(u0), alpha);
          ctx.lineWidth = width * (0.5 + u0 * 0.6);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }
      const mark = spiralPt(Math.PI);
      const markGlow = ctx.createRadialGradient(mark.x, mark.y, 0, mark.x, mark.y, 15);
      markGlow.addColorStop(0, "rgb(243 241 236 / 0.55)");
      markGlow.addColorStop(1, "transparent");
      ctx.fillStyle = markGlow;
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, 15, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f3f1ec";
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "600 12px ui-monospace, monospace";
      ctx.fillStyle = "rgb(243 241 236 / 0.75)";
      ctx.fillText("e^iπ = −1", mark.x - 30, mark.y - 14);

      // Re / Im axes: hairlines through the origin.
      ctx.strokeStyle = css(SNOW, 0.08);
      ctx.lineWidth = 1;
      for (const [a, b] of [
        [{ x: -1.06, y: 0, z: 0.02 }, { x: 1.06, y: 0, z: 0.02 }],
        [{ x: 0, y: -1.06, z: 0.02 }, { x: 0, y: 1.06, z: 0.02 }],
      ] as const) {
        const p0 = project(a, cx, cy, R);
        const p1 = project(b, cx, cy, R);
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      // Hairline rings, back to front. Snow edge-light, tinted only
      // where the human/machine ramp passes; strongest at the light.
      RINGS.forEach((ring, k) => {
        const depth = 0.45 + (k / (RINGS.length - 1)) * 0.55;
        ctx.lineCap = "round";
        for (let i = 0; i < SEGMENTS; i++) {
          const t0 = (i / SEGMENTS) * Math.PI * 2;
          const t1 = ((i + 1) / SEGMENTS) * Math.PI * 2;
          const tm = (t0 + t1) / 2;
          const lit = 0.5 + 0.5 * Math.cos(tm - light);
          const tint = mix(SNOW, ramp(0.5 + 0.5 * Math.cos(tm)), 0.38);
          const p0 = at(t0, ring.r, Z(ring.z));
          const p1 = at(t1, ring.r, Z(ring.z));
          ctx.strokeStyle = css(tint, depth * (0.12 + lit * lit * 0.5));
          ctx.lineWidth = k === RINGS.length - 1 ? 1.6 : 1.1;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      });
      // Engraved ticks on the outer ring, lit side only.
      ctx.strokeStyle = css(SNOW, 0.4);
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < 72; i++) {
        const t = (i / 72) * Math.PI * 2;
        if (Math.cos(t - light) < 0.35) continue;
        const a = at(t, i % 6 === 0 ? 1.015 : 1.03, Z(0.34));
        const b = at(t, 1.06, Z(0.34));
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
      }
      ctx.stroke();

      // Tilted orbit filament, slowly precessing.
      ctx.lineCap = "round";
      const orbitTilt = 0.62 + Math.sin(spin * 2.2) * 0.08;
      for (let i = 0; i < SEGMENTS; i++) {
        const t0 = (i / SEGMENTS) * Math.PI * 2;
        const t1 = ((i + 1) / SEGMENTS) * Math.PI * 2;
        const pt = (t: number) => {
          const x = Math.cos(t) * 0.55;
          const y = Math.sin(t) * 0.55 * Math.cos(orbitTilt);
          const z = Math.sin(t) * 0.55 * Math.sin(orbitTilt) + 0.06;
          const ca = Math.cos(spin * 1.4);
          const sa = Math.sin(spin * 1.4);
          return project({ x: x * ca + z * sa, y, z: -x * sa + z * ca }, cx, cy, R);
        };
        const p0 = pt(t0);
        const p1 = pt(t1);
        ctx.strokeStyle = css(ramp(0.5 + 0.5 * Math.cos((t0 + t1) / 2)), 0.26);
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(p0.x, p0.y);
        ctx.lineTo(p1.x, p1.y);
        ctx.stroke();
      }

      // Origin point.
      const origin = project({ x: 0, y: 0, z: 0.02 }, cx, cy, R);
      ctx.fillStyle = css(SNOW, 0.9);
      ctx.beginPath();
      ctx.arc(origin.x, origin.y, 2.6, 0, Math.PI * 2);
      ctx.fill();

      // Twin iota light traces: a fine vertical filament brightening
      // toward a point of light. The letter i drawn, not built.
      const separation = R * (0.10 + explode * 0.12);
      const traces: [number, RGB][] = [
        [cx - separation, AMBER],
        [cx + separation, CYAN],
      ];
      for (const [px, color] of traces) {
        const topY = cy - R * 0.34;
        const baseY = cy + R * 0.36;
        // Halo.
        const halo = ctx.createLinearGradient(0, baseY, 0, topY);
        halo.addColorStop(0, css(color, 0.05));
        halo.addColorStop(1, css(color, 0.16));
        ctx.strokeStyle = halo;
        ctx.lineWidth = 9;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(px, baseY);
        ctx.lineTo(px, topY);
        ctx.stroke();
        // Filament.
        const filament = ctx.createLinearGradient(0, baseY, 0, topY);
        filament.addColorStop(0, css(color, 0.35));
        filament.addColorStop(0.75, css(color, 0.95));
        filament.addColorStop(1, css(mix(color, SNOW, 0.45), 1));
        ctx.strokeStyle = filament;
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(px, baseY);
        ctx.lineTo(px, cy - R * 0.22);
        ctx.stroke();
        // Point of light.
        const dotGlow = ctx.createRadialGradient(px, topY, 0, px, topY, R * 0.075);
        dotGlow.addColorStop(0, css(color, 0.65));
        dotGlow.addColorStop(1, css(color, 0));
        ctx.fillStyle = dotGlow;
        ctx.beginPath();
        ctx.arc(px, topY, R * 0.075, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = css(mix(color, SNOW, 0.55));
        ctx.beginPath();
        ctx.arc(px, topY, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Depth fog: edges dissolve into the ink.
      const fog = ctx.createRadialGradient(cx, cy, R * 0.78, cx, cy, R * 1.24);
      fog.addColorStop(0, "transparent");
      fog.addColorStop(1, "rgb(10 11 14 / 0.34)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);
    };

    const frame = (time: number) => {
      if (!running) return;
      if (time - lastDraw >= 33) {
        lastDraw = time;
        spin += 0.0032;
        const sceneP = progressRef?.current ?? 0;
        targetYaw = -0.34 + pointerYaw + sceneP * 0.92;
        targetPitch = 0.36 + pointerPitch - sceneP * 0.18;
        yaw += (targetYaw - yaw) * 0.07;
        pitch += (targetPitch - pitch) * 0.07;
        draw();
      }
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
      pointerYaw = (e.clientX / window.innerWidth - 0.5) * 0.45;
      pointerPitch = (e.clientY / window.innerHeight - 0.5) * 0.28;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();

    if (reduced) {
      draw();
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    start();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [progressRef]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

/**
 * Hero object entry: WebGL plane of light first (fresnel glass,
 * refraction, environment), canvas version as fallback when WebGL
 * is unavailable, fails to compile, or loses its context.
 */
export function HeroObject({
  className = "",
  progressRef,
}: {
  className?: string;
  progressRef?: RefObject<number>;
}) {
  const [glFailed, setGlFailed] = useState(false);
  if (glFailed) return <CanvasHeroObject className={className} progressRef={progressRef} />;
  return (
    <HeroObjectGL
      className={className}
      progressRef={progressRef}
      onFail={() => setGlFailed(true)}
    />
  );
}
