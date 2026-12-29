"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { HeroObjectGL } from "./HeroObjectGL";

/**
 * The Euler aperture — thiink's original hero object (v3, material pass).
 *
 * A complex-plane instrument rendered as a physical object, not a
 * wireframe: six thick extruded ring bands of dark metal/glass with
 * per-segment light shading, stepped barrel walls between them, a
 * coated-glass inner disc, specular arcs where the light catches, depth
 * fog, a contact shadow, and the twin iota pillars as tapered
 * glass/metal monoliths — one i human (amber), one i machine (cyan) —
 * with rim light and floor reflections. The Euler spiral e^{iθ} winds
 * through the aperture to the marked point e^{iπ} = −1. Pointer moves
 * the viewing angle; scrolling turns the instrument as the hero leaves.
 * Pure canvas, no library, no image asset, nothing copied.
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

const SEGMENTS = 96;
const AMBER: RGB = [240, 163, 94];
const ROSE: RGB = [229, 139, 177];
const CYAN: RGB = [103, 207, 227];
const SNOW: RGB = [243, 241, 236];

/** Thick ring bands, back to front: outer/inner radius and depth. */
const BANDS = [
  { ro: 0.47, ri: 0.405, z: -0.2 },
  { ro: 0.59, ri: 0.515, z: -0.04 },
  { ro: 0.71, ri: 0.625, z: 0.12 },
  { ro: 0.84, ri: 0.745, z: 0.28 },
  { ro: 0.98, ri: 0.875, z: 0.44 },
  { ro: 1.07, ri: 0.985, z: 0.56 },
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
    // Viewing angle: eases toward pointer + scroll targets.
    let yaw = -0.42;
    let pitch = 0.52;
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

    const draw = () => {
      if (!w || !h) return;
      ctx.clearRect(0, 0, w, h);
      // Full-bleed canvas (no wrapper edge to seam against the ink);
      // the instrument is placed right on desktop, top on mobile so
      // the copy below it sits in a clear zone.
      const wide = w >= 1024;
      const mid = !wide && w >= 640;
      const cx = wide ? w * 0.735 : mid ? w * 0.62 : w * 0.58;
      const cy = wide ? h * 0.52 : mid ? h * 0.27 : h * 0.2;
      const R = wide ? Math.min(h * 0.6, w * 0.38) : mid ? w * 0.42 : w * 0.5;
      // Light sits upper-left; it shifts a little as the object turns.
      const light = -2.3 + yaw * 0.55;
      // Scene progress: as the pinned hero scrolls, the instrument
      // opens — ring bands separate along z, pillars drift apart,
      // the spiral winds wider. Smoothstep so it eases at both ends.
      const sceneP = progressRef?.current ?? 0;
      const explode = sceneP * sceneP * (3 - 2 * sceneP);
      const Z = (z: number) => z * (1 + explode * 1.45) - explode * 0.08;
      const at = (t: number, r: number, z: number) =>
        project({ x: Math.cos(t) * r, y: Math.sin(t) * r, z }, cx, cy, R);
      /** Segment quad between two radii/depths, filled with `fill`. */
      const quad = (
        t0: number, t1: number,
        rA: number, zA: number, rB: number, zB: number,
        fill: string,
      ) => {
        const a = at(t0, rA, zA);
        const b = at(t1, rA, zA);
        const c = at(t1, rB, zB);
        const d = at(t0, rB, zB);
        ctx.fillStyle = fill;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(c.x, c.y);
        ctx.lineTo(d.x, d.y);
        ctx.closePath();
        ctx.fill();
      };
      const discPath = (r: number, z: number) => {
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
        [0.3, "rgb(240 163 94 / 0.1)"],
        [0.74, "rgb(103 207 227 / 0.09)"],
      ] as const) {
        const g = ctx.createRadialGradient(w * gx, cy, 0, w * gx, cy, R * 1.3);
        g.addColorStop(0, color);
        g.addColorStop(1, "transparent");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, w, h);
      }

      // Contact shadow: the instrument rests in space, it does not float
      // as lines on a page.
      const shadow = ctx.createRadialGradient(cx, cy + R * 0.92, 0, cx, cy + R * 0.92, R * 0.95);
      shadow.addColorStop(0, "rgb(0 0 0 / 0.6)");
      shadow.addColorStop(0.6, "rgb(0 0 0 / 0.28)");
      shadow.addColorStop(1, "transparent");
      ctx.fillStyle = shadow;
      ctx.beginPath();
      ctx.ellipse(cx, cy + R * 0.92, R * 0.95, R * 0.16, 0, 0, Math.PI * 2);
      ctx.fill();

      // Outer barrel wall: the side of the instrument, from the front
      // bezel back into darkness. Per-segment radial shading.
      for (let i = 0; i < SEGMENTS; i++) {
        const t0 = (i / SEGMENTS) * Math.PI * 2;
        const t1 = ((i + 1) / SEGMENTS) * Math.PI * 2;
        const tm = (t0 + t1) / 2;
        const diffuse = 0.5 + 0.5 * Math.cos(tm - light);
        const spec = Math.pow(Math.max(0, Math.cos(tm - light)), 14);
        let c = mix([7, 8, 11], [34, 38, 48], Math.pow(diffuse, 1.6));
        c = mix(c, ramp(0.5 + 0.5 * Math.cos(tm)), 0.08 + spec * 0.3);
        c = mix(c, SNOW, spec * 0.45);
        quad(t0, t1, 1.07, Z(0.56), 1.07, Z(-0.42), css(c));
      }

      // Back plate inside the barrel.
      discPath(1.07, Z(-0.42));
      const back = ctx.createRadialGradient(cx - R * 0.3, cy - R * 0.4, R * 0.1, cx, cy, R * 1.2);
      back.addColorStop(0, "rgb(38 42 54)");
      back.addColorStop(0.55, "rgb(18 20 27)");
      back.addColorStop(1, "rgb(6 7 10)");
      ctx.fillStyle = back;
      ctx.fill();

      // Coated-glass inner disc: deep glass, diagonal sheen,
      // iridescent coating arcs.
      discPath(0.405, Z(-0.3));
      const glass = ctx.createRadialGradient(cx - R * 0.16, cy - R * 0.24, R * 0.04, cx, cy, R * 0.52);
      glass.addColorStop(0, "rgb(72 82 96)");
      glass.addColorStop(0.4, "rgb(30 38 50)");
      glass.addColorStop(0.75, "rgb(20 24 36)");
      glass.addColorStop(1, "rgb(8 10 15)");
      ctx.fillStyle = glass;
      ctx.fill();
      ctx.save();
      discPath(0.405, Z(-0.3));
      ctx.clip();
      const sheen = ctx.createLinearGradient(cx - R * 0.45, cy - R * 0.5, cx + R * 0.3, cy + R * 0.45);
      sheen.addColorStop(0, "rgb(243 241 236 / 0.2)");
      sheen.addColorStop(0.35, "rgb(103 207 227 / 0.07)");
      sheen.addColorStop(0.62, "rgb(229 139 177 / 0.06)");
      sheen.addColorStop(1, "transparent");
      ctx.fillStyle = sheen;
      ctx.fillRect(cx - R * 0.6, cy - R * 0.6, R * 1.2, R * 1.2);
      for (const [r, color, alpha] of [
        [0.34, CYAN, 0.22],
        [0.26, ROSE, 0.16],
        [0.17, AMBER, 0.18],
      ] as const) {
        ctx.strokeStyle = css(color, alpha);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i <= SEGMENTS; i++) {
          const p = at((i / SEGMENTS) * Math.PI * 2, r, Z(-0.29));
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      }
      ctx.restore();

      // Ring bands with stepped barrel walls between them, back to
      // front. Each segment is shaded by its angle to the light:
      // dark metal away from it, tinted glass toward it, a hard
      // specular streak where the surface turns through the light.
      BANDS.forEach((band, k) => {
        const depth = 0.5 + (k / (BANDS.length - 1)) * 0.5; // depth fog
        if (k > 0) {
          // Barrel wall stepping down to the previous (inner) band.
          const prev = BANDS[k - 1];
          for (let i = 0; i < SEGMENTS; i++) {
            const t0 = (i / SEGMENTS) * Math.PI * 2;
            const t1 = ((i + 1) / SEGMENTS) * Math.PI * 2;
            const tm = (t0 + t1) / 2;
            const diffuse = 0.5 + 0.5 * Math.cos(tm - light);
            const bounce = Math.max(0, Math.sin(tm)) ** 2; // floor bounce below
            let c = mix([7, 8, 11], [34, 38, 48], diffuse * 0.8);
            c = mix(c, ramp(0.5 + 0.5 * Math.cos(tm)), 0.05 + bounce * 0.14);
            c = mix([10, 11, 14], c, depth);
            quad(t0, t1, band.ri, Z(band.z), prev.ro, Z(prev.z), css(c));
          }
        }
        for (let i = 0; i < SEGMENTS; i++) {
          const t0 = (i / SEGMENTS) * Math.PI * 2;
          const t1 = ((i + 1) / SEGMENTS) * Math.PI * 2;
          const tm = (t0 + t1) / 2;
          const cosL = Math.cos(tm - light);
          const diffuse = 0.5 + 0.5 * cosL;
          const spec = Math.pow(Math.max(0, cosL), 20);
          let c = mix([9, 11, 15], [34, 38, 50], Math.pow(diffuse, 2.1));
          c = mix(c, ramp(0.5 + 0.5 * Math.cos(tm)), 0.07 + spec * 0.38);
          c = mix(c, SNOW, spec * 0.55);
          c = mix([10, 11, 14], c, depth);
          quad(t0, t1, band.ro, Z(band.z), band.ri, Z(band.z), css(c));
        }
        // Specular arc on the band's outer edge, strongest at the light.
        ctx.lineWidth = k === BANDS.length - 1 ? 2.6 : 1.8;
        ctx.lineCap = "round";
        for (let i = 0; i < 28; i++) {
          const t0 = light - 0.85 + (i / 28) * 1.7;
          const t1 = light - 0.85 + ((i + 1) / 28) * 1.7;
          const a = Math.pow(Math.max(0, Math.cos((t0 + t1) / 2 - light)), 6);
          if (a < 0.03) continue;
          const p0 = at(t0, band.ro - 0.004, Z(band.z) + 0.004);
          const p1 = at(t1, band.ro - 0.004, Z(band.z) + 0.004);
          ctx.strokeStyle = css(SNOW, a * 0.75 * depth);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        // Inner-edge ambient occlusion: a dark line where band meets wall.
        ctx.strokeStyle = "rgb(0 0 0 / 0.45)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        for (let i = 0; i <= SEGMENTS; i++) {
          const p = at((i / SEGMENTS) * Math.PI * 2, band.ri + 0.003, Z(band.z));
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.stroke();
      });

      // Tick marks engraved on the front bezel — instrument, not ornament.
      const bezel = BANDS[BANDS.length - 1];
      for (const [alpha, litOnly] of [[0.32, false], [0.85, true]] as const) {
        ctx.strokeStyle = css(SNOW, alpha);
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        for (let i = 0; i < 72; i++) {
          const t = (i / 72) * Math.PI * 2 + spin * 0.25;
          if (litOnly && Math.cos(t - light) < 0.55) continue;
          const inner = i % 6 === 0 ? 0.995 : 1.012;
          const a = at(t, inner, Z(bezel.z) + 0.005);
          const b = at(t, 1.058, Z(bezel.z) + 0.005);
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
        }
        ctx.stroke();
      }

      // Euler spiral e^{iθ}: a lit filament winding out through the
      // aperture, tapered, amber (human) to cyan (machine).
      const turns = Math.PI * 4;
      const spiralPt = (u: number) => {
        const t = u * turns + spin * 0.6;
        const r = 0.05 + u * 0.88;
        return project(
          { x: Math.cos(t) * r, y: Math.sin(t) * r, z: Z(0.1 + Math.sin(t * 0.5) * 0.3) },
          cx, cy, R,
        );
      };
      ctx.lineCap = "round";
      for (const [width, alpha] of [[6, 0.14], [2.3, 0.95]] as const) {
        for (let i = 0; i < 140; i++) {
          const u0 = i / 140;
          const u1 = (i + 1) / 140;
          const p0 = spiralPt(u0);
          const p1 = spiralPt(u1);
          ctx.strokeStyle = css(ramp(u0), alpha);
          ctx.lineWidth = width * (0.45 + u0 * 0.75);
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
      }
      // The point e^{iπ} = −1, marked on the spiral's first half-turn.
      const markT = Math.PI + spin * 0.6;
      const mark = project(
        { x: Math.cos(markT) * 0.27, y: Math.sin(markT) * 0.27, z: Z(0.1 + Math.sin(markT * 0.5) * 0.3) },
        cx, cy, R,
      );
      const markGlow = ctx.createRadialGradient(mark.x, mark.y, 0, mark.x, mark.y, 16);
      markGlow.addColorStop(0, "rgb(243 241 236 / 0.5)");
      markGlow.addColorStop(1, "transparent");
      ctx.fillStyle = markGlow;
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#f3f1ec";
      ctx.beginPath();
      ctx.arc(mark.x, mark.y, 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.font = "600 12px ui-monospace, monospace";
      ctx.fillStyle = "rgb(243 241 236 / 0.8)";
      ctx.fillText("e^iπ = −1", mark.x - 30, mark.y - 15);

      // Twin iota monoliths in the foreground: tapered glass/metal
      // slabs with a lit core, side face, top cap, rim light, sphere
      // dot, floor reflection and contact shadow.
      const topY = cy - R * 0.4;
      const baseY = cy + R * 0.46;
      const halfTop = R * 0.037;
      const halfBase = R * 0.054;
      const separation = R * (0.115 + explode * 0.12);
      const monoliths: [number, RGB][] = [
        [cx - separation, AMBER],
        [cx + separation, CYAN],
      ];
      for (const [px, color] of monoliths) {
        // Floor reflection, fading down.
        const refl = ctx.createLinearGradient(0, baseY, 0, baseY + R * 0.18);
        refl.addColorStop(0, css(color, 0.22));
        refl.addColorStop(1, css(color, 0));
        ctx.fillStyle = refl;
        ctx.beginPath();
        ctx.moveTo(px - halfBase, baseY);
        ctx.lineTo(px + halfBase, baseY);
        ctx.lineTo(px + halfTop * 1.15, baseY + R * 0.18);
        ctx.lineTo(px - halfTop * 1.15, baseY + R * 0.18);
        ctx.closePath();
        ctx.fill();
        // Contact shadow.
        const cs = ctx.createRadialGradient(px, baseY + 6, 0, px, baseY + 6, R * 0.17);
        cs.addColorStop(0, "rgb(0 0 0 / 0.65)");
        cs.addColorStop(1, "transparent");
        ctx.fillStyle = cs;
        ctx.beginPath();
        ctx.ellipse(px, baseY + 6, R * 0.17, R * 0.035, 0, 0, Math.PI * 2);
        ctx.fill();
        // Side face (right, turned away from the light).
        const dx = R * 0.03;
        const dy = -R * 0.022;
        ctx.fillStyle = css(mix(color, [6, 7, 10], 0.78));
        ctx.beginPath();
        ctx.moveTo(px + halfTop, topY);
        ctx.lineTo(px + halfTop + dx, topY + dy);
        ctx.lineTo(px + halfBase + dx, baseY + dy);
        ctx.lineTo(px + halfBase, baseY);
        ctx.closePath();
        ctx.fill();
        // Front face: dark glass at the base rising to lit colour.
        const face = ctx.createLinearGradient(0, baseY, 0, topY);
        face.addColorStop(0, css(mix(color, [8, 9, 12], 0.82)));
        face.addColorStop(0.55, css(mix(color, [8, 9, 12], 0.58)));
        face.addColorStop(1, css(mix(color, [8, 9, 12], 0.22)));
        ctx.fillStyle = face;
        ctx.beginPath();
        ctx.moveTo(px - halfTop, topY);
        ctx.lineTo(px + halfTop, topY);
        ctx.lineTo(px + halfBase, baseY);
        ctx.lineTo(px - halfBase, baseY);
        ctx.closePath();
        ctx.fill();
        // Lit core inside the glass.
        const core = ctx.createLinearGradient(0, baseY, 0, topY);
        core.addColorStop(0, css(color, 0.12));
        core.addColorStop(1, css(color, 0.75));
        ctx.fillStyle = core;
        ctx.beginPath();
        ctx.moveTo(px - halfTop * 0.42, topY + R * 0.02);
        ctx.lineTo(px + halfTop * 0.42, topY + R * 0.02);
        ctx.lineTo(px + halfBase * 0.42, baseY);
        ctx.lineTo(px - halfBase * 0.42, baseY);
        ctx.closePath();
        ctx.fill();
        // Top cap catching the light.
        ctx.fillStyle = css(mix(color, SNOW, 0.45));
        ctx.beginPath();
        ctx.moveTo(px - halfTop, topY);
        ctx.lineTo(px - halfTop + dx, topY + dy);
        ctx.lineTo(px + halfTop + dx, topY + dy);
        ctx.lineTo(px + halfTop, topY);
        ctx.closePath();
        ctx.fill();
        // Rim light: bright on the lit (left) edge, faint on the right.
        ctx.lineCap = "round";
        ctx.strokeStyle = css(mix(color, SNOW, 0.55), 0.95);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(px - halfTop, topY);
        ctx.lineTo(px - halfBase, baseY);
        ctx.stroke();
        ctx.strokeStyle = css(color, 0.4);
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(px + halfTop + dx, topY + dy);
        ctx.lineTo(px + halfBase + dx, baseY + dy);
        ctx.stroke();
        // Sphere dot above: radial shading, highlight toward the light.
        const dotR = R * 0.033;
        const dotY = topY - R * 0.13;
        const sphere = ctx.createRadialGradient(
          px - dotR * 0.4, dotY - dotR * 0.45, dotR * 0.15,
          px, dotY, dotR * 1.15,
        );
        sphere.addColorStop(0, css(mix(color, SNOW, 0.75)));
        sphere.addColorStop(0.45, css(color));
        sphere.addColorStop(1, css(mix(color, [6, 7, 10], 0.72)));
        ctx.fillStyle = sphere;
        ctx.beginPath();
        ctx.arc(px, dotY, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Environment reflection: a soft diagonal window streak across
      // the glass and chromatic rim arcs (amber/cyan fringing) so the
      // aperture reads as coated optics, not flat rings.
      ctx.save();
      discPath(0.98, Z(0.56));
      ctx.clip();
      const streak = ctx.createLinearGradient(cx - R, cy - R, cx + R * 0.4, cy + R);
      streak.addColorStop(0.32, "transparent");
      streak.addColorStop(0.46, "rgb(243 241 236 / 0.10)");
      streak.addColorStop(0.52, "rgb(103 207 227 / 0.08)");
      streak.addColorStop(0.62, "transparent");
      ctx.fillStyle = streak;
      ctx.fillRect(cx - R * 1.1, cy - R * 1.1, R * 2.2, R * 2.2);
      ctx.restore();
      for (const [color, offset, alpha] of [[AMBER, -0.006, 0.35], [CYAN, 0.006, 0.35]] as const) {
        ctx.strokeStyle = css(color, alpha);
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        for (let i = 0; i <= SEGMENTS; i++) {
          const t = (i / SEGMENTS) * Math.PI * 2;
          const pt = at(t, 1.07 + offset, Z(0.56));
          if (i === 0) ctx.moveTo(pt.x, pt.y); else ctx.lineTo(pt.x, pt.y);
        }
        ctx.stroke();
      }

      // Depth fog: edges of the instrument dissolve into the ink.
      const fog = ctx.createRadialGradient(cx, cy, R * 0.72, cx, cy, R * 1.32);
      fog.addColorStop(0, "transparent");
      fog.addColorStop(1, "rgb(10 11 14 / 0.62)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, w, h);
    };

    const frame = (time: number) => {
      if (!running) return;
      // ~30fps cap: slow instrument, half the paint cost.
      if (time - lastDraw >= 33) {
        lastDraw = time;
        spin += 0.0032;
        const sceneP = progressRef?.current ?? 0;
        targetYaw = -0.42 + pointerYaw + sceneP * 1.02;
        targetPitch = 0.52 + pointerPitch - sceneP * 0.22;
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
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      pointerYaw = nx * 0.55;
      pointerPitch = ny * 0.34;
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
 * Hero object entry: WebGL aperture first (true reflection /
 * refraction / environment), canvas aperture as fallback when
 * WebGL is unavailable, fails to compile, or loses its context.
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
