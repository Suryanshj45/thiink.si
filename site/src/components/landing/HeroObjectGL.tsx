"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * The Euler aperture in WebGL (v6) — the material pass the canvas
 * version could not do: a raymarched instrument (six metal ring
 * bands, coated-glass disc, twin iota monoliths, orbit filaments)
 * shaded with true environment reflection, fresnel, refraction
 * through the glass and pillars, iridescent coating shift and
 * specular key light. The environment is procedural (dark studio,
 * warm human window left, cyan machine window right) — no HDR
 * asset, no library, nothing copied.
 *
 * Contract: render scale < 1 (soft upscale reads photographic and
 * halves fragment cost), ~30fps cap, pauses off-screen / hidden
 * tab, one static frame under prefers-reduced-motion, decorative
 * aria-hidden. Any failure (no WebGL, shader compile, context
 * lost) calls onFail and the caller swaps in the canvas aperture.
 */

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const frag = (steps: number) => `
precision highp float;
uniform vec2 uRes;
uniform vec2 uCenter;
uniform float uScale;
uniform float uYaw;
uniform float uPitch;
uniform float uExplode;
uniform float uTime;
uniform float uSep;

const vec3 AMBER = vec3(0.94, 0.64, 0.37);
const vec3 ROSE = vec3(0.90, 0.55, 0.69);
const vec3 CYAN = vec3(0.40, 0.81, 0.89);

vec3 ramp(float u) {
  return u < 0.5 ? mix(AMBER, ROSE, u * 2.0) : mix(ROSE, CYAN, (u - 0.5) * 2.0);
}
mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 rotY(float a) { float c = cos(a), s = sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }

float sdTorus(vec3 p, float R, float r) {
  return length(vec2(length(p.xy) - R, p.z)) - r;
}
float sdCylinderZ(vec3 p, float R, float halfH) {
  vec2 d = vec2(length(p.xy) - R, abs(p.z) - halfH);
  return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0);
}
float sdRoundBox(vec3 p, vec3 b, float r) {
  vec3 q = abs(p) - b;
  return length(max(q, 0.0)) + min(max(q.x, max(q.y, q.z)), 0.0) - r;
}

/* Scene SDF. Returns (distance, material):
   1 metal bands/barrel, 2 coated glass, 3 amber pillar/sphere,
   4 cyan pillar/sphere, 5 orbit filament. */
vec2 map(vec3 p) {
  vec3 q = rotY(uYaw) * rotX(uPitch) * p;
  float ex = uExplode;
  vec2 res = vec2(1e5, 0.0);
  /* Six extruded ring bands; scroll separates them along z. */
  float radii[6];
  radii[0] = 0.47; radii[1] = 0.59; radii[2] = 0.71;
  radii[3] = 0.84; radii[4] = 0.98; radii[5] = 1.07;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = (-0.20 + fi * 0.152) * (1.0 + ex * 1.5) - ex * 0.10;
    float tube = 0.040 + fi * 0.0022;
    float d = sdTorus(q - vec3(0.0, 0.0, z), radii[i] - tube, tube);
    if (d < res.x) res = vec2(d, 1.0);
  }
  /* Barrel shell behind the bands. */
  float barrel = max(abs(length(q.xy) - 1.085) - 0.016,
                     abs(q.z + 0.08 * (1.0 + ex)) - 0.60 * (1.0 + ex * 0.7));
  if (barrel < res.x) res = vec2(barrel, 6.0);
  /* Coated-glass inner disc. */
  float glass = sdCylinderZ(q - vec3(0.0, 0.0, -0.30 - ex * 0.25), 0.42, 0.028);
  if (glass < res.x) res = vec2(glass, 2.0);
  /* Orbit filaments inside the aperture (the e^{i\\theta} winding,
     read as lit orbits), tilted against the ring plane. */
  vec3 oq = rotX(0.55 + uTime * 0.05) * rotY(uTime * 0.11) * q;
  float orbit1 = sdTorus(oq - vec3(0.0, 0.0, 0.02), 0.34, 0.0042);
  float orbit2 = sdTorus(rotX(-0.4) * q - vec3(0.0, 0.0, 0.10), 0.22, 0.0036);
  float orbit = min(orbit1, orbit2);
  if (orbit < res.x) res = vec2(orbit, 5.0);
  /* Twin iota monoliths + sphere dots, foreground, unrotated so
     they stand while the instrument turns behind them. */
  for (int i = 0; i < 2; i++) {
    float sgn = i == 0 ? -1.0 : 1.0;
    vec3 c = vec3(sgn * uSep, -0.05, 0.78);
    vec3 lp = p - c;
    lp.x *= 1.0 + (0.42 - lp.y) * 0.28; /* taper toward the top */
    float pillar = sdRoundBox(lp, vec3(0.040, 0.37, 0.058), 0.026);
    float sphere = length(p - vec3(sgn * uSep, 0.48, 0.78)) - 0.047;
    float d = min(pillar, sphere);
    if (d < res.x) res = vec2(d, i == 0 ? 3.0 : 4.0);
  }
  return res;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0016, -0.0016);
  return normalize(
    e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x +
    e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x);
}

/* Procedural studio environment: dark room, warm window left
   (human), cyan window right (machine), soft top light. This is
   what the metal reflects and the glass refracts. */
vec3 env(vec3 d) {
  vec3 col = mix(vec3(0.015, 0.017, 0.024), vec3(0.05, 0.06, 0.085),
                 smoothstep(-0.7, 0.9, d.y));
  float warm = pow(max(dot(d, normalize(vec3(-0.75, 0.35, 0.55))), 0.0), 6.0);
  float cool = pow(max(dot(d, normalize(vec3(0.8, 0.15, 0.5))), 0.0), 6.0);
  float top = pow(max(dot(d, normalize(vec3(-0.25, 0.95, 0.35))), 0.0), 18.0);
  /* Hard window streaks: the bright rectangles real optics catch. */
  float streak = smoothstep(0.985, 0.999,
      dot(d, normalize(vec3(-0.45, 0.62, 0.64))));
  float streak2 = smoothstep(0.99, 0.9995,
      dot(d, normalize(vec3(0.55, 0.45, 0.7))));
  col += AMBER * warm * 0.55 + CYAN * cool * 0.5;
  col += vec3(0.9, 0.92, 0.95) * top * 0.85;
  col += vec3(1.0, 0.98, 0.94) * streak * 2.6;
  col += CYAN * streak2 * 1.4;
  return col;
}

float softShadow(vec3 ro, vec3 rd) {
  float res = 1.0;
  float t = 0.03;
  for (int i = 0; i < 18; i++) {
    float h = map(ro + rd * t).x;
    res = min(res, 9.0 * h / t);
    t += clamp(h, 0.02, 0.16);
    if (res < 0.02 || t > 2.6) break;
  }
  return clamp(res, 0.0, 1.0);
}

void main() {
  vec2 uv = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;
  uv.x *= uRes.x / uRes.y;
  vec2 q = (uv - uCenter) / uScale;
  vec3 ro = vec3(0.0, 0.0, 3.4);
  vec3 rd = normalize(vec3(q * 0.32, -1.0));

  /* Ambient glow + contact shadow behind the instrument. */
  float glowL = exp(-length(q - vec2(-0.55, 0.1)) * 2.3);
  float glowR = exp(-length(q - vec2(0.6, 0.05)) * 2.3);
  vec3 bg = AMBER * glowL * 0.055 + CYAN * glowR * 0.05;
  float shadow = exp(-pow((q.y + 1.02) * 3.4, 2.0)) * exp(-pow(q.x * 0.85, 2.0));
  float bgAlpha = clamp(glowL + glowR, 0.0, 1.0) * 0.22 + shadow * 0.5;
  bg *= 1.0 - shadow * 0.7;

  float t = 0.0;
  float mat = 0.0;
  bool hit = false;
  for (int i = 0; i < ${steps}; i++) {
    vec3 p = ro + rd * t;
    vec2 h = map(p);
    if (h.x < 0.0012 * (1.0 + t)) { hit = true; mat = h.y; break; }
    t += h.x * 0.92;
    if (t > 7.0) break;
  }
  if (!hit) {
    gl_FragColor = vec4(bg, bgAlpha);
    return;
  }

  vec3 p = ro + rd * t;
  vec3 n = calcNormal(p);
  vec3 v = -rd;
  float fres = pow(1.0 - max(dot(n, v), 0.0), 5.0);
  fres = 0.04 + 0.96 * fres;
  vec3 keyDir = normalize(vec3(-0.55, 0.75, 0.65));
  float diff = max(dot(n, keyDir), 0.0);
  float spec = pow(max(dot(reflect(-keyDir, n), v), 0.0), 90.0);
  vec3 refl = env(reflect(rd, n));
  vec3 col = vec3(0.0);

  if (mat < 1.5) {
    /* Dark machined metal: tinted F0 from the human/machine ramp,
       sharp environment reflection, engraved bezel ticks. */
    vec3 local = rotY(uYaw) * rotX(uPitch) * p;
    float ang = atan(local.y, local.x);
    float tick = smoothstep(0.93, 0.995, sin(ang * 60.0)) *
                 smoothstep(1.005, 1.045, length(local.xy)) *
                 (1.0 - smoothstep(1.055, 1.085, length(local.xy))) *
                 step(0.52, local.z);
    vec3 f0 = mix(vec3(0.32, 0.34, 0.40), ramp(0.5 + 0.5 * cos(ang)), 0.42);
    float sh = softShadow(p + n * 0.012, keyDir);
    col = vec3(0.028, 0.032, 0.042) * (0.35 + diff * sh);
    col += refl * mix(f0, vec3(1.0), fres) * 0.92;
    col += vec3(1.0, 0.98, 0.94) * spec * sh * 1.6;
    col += vec3(0.95) * tick * (0.02 + diff * 0.07);
    col += ramp(0.5 + 0.5 * cos(ang)) * pow(1.0 - max(dot(n, v), 0.0), 3.0) * 0.16;
  } else if (mat < 2.5) {
    /* Coated glass: refraction bends the studio, reflection rides
       on top, coating colour shifts with viewing angle. */
    vec3 refr = env(refract(rd, n, 1.0 / 1.45));
    vec3 coat = ramp(clamp(fres * 1.6, 0.0, 1.0));
    vec3 glocal = rotY(uYaw) * rotX(uPitch) * p;
    float gr = length(glocal.xy);
    float coatRings = 0.5 + 0.5 * sin(gr * 46.0 - 1.2);
    col = refr * vec3(0.62, 0.78, 0.9) * (0.9 + coatRings * 0.55);
    col += coat * coatRings * 0.10;
    col += vec3(0.02, 0.04, 0.06) * smoothstep(0.42, 0.0, gr);
    col += refl * (0.25 + fres * 1.5);
    col += coat * fres * 0.55;
    col += vec3(1.0) * spec * 2.2;
  } else if (mat < 4.5) {
    /* Iota monoliths: coloured glass with a lit core. */
    vec3 tint = mat < 3.5 ? AMBER : CYAN;
    vec3 refr = env(refract(rd, n, 1.0 / 1.5));
    float core = smoothstep(-0.45, 0.42, p.y);
    float edge = smoothstep(0.015, 0.055, abs(abs(p.x) - uSep));
    col = refr * tint * 0.7;
    col += refl * (0.14 + fres * 1.5);
    col += tint * mix(0.03, 0.42, core) * (1.0 - edge * 0.45);
    col *= 0.55 + core * 0.65;
    col += vec3(1.0) * spec * 1.8;
  } else if (mat > 5.5) {
    /* Barrel shell: near-black housing, faint reflection only. */
    col = vec3(0.012, 0.014, 0.02) * (0.4 + diff);
    col += refl * 0.16;
    col += vec3(1.0) * spec * 0.25;
  } else {
    /* Orbit filament: emissive, amber (human) to cyan (machine). */
    vec3 tint = ramp(clamp(0.5 + p.x * 1.4, 0.0, 1.0));
    col = tint * 0.85 + vec3(0.03);
  }

  /* Depth fog into the ink + filmic tone map. */
  float fog = smoothstep(2.6, 5.2, t);
  col = mix(col, vec3(0.012, 0.014, 0.02), fog * 0.55);
  col = col * 1.35;
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(0.86));
  gl_FragColor = vec4(col, 1.0);
}
`;

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

export function HeroObjectGL({
  className = "",
  progressRef,
  onFail,
}: {
  className?: string;
  progressRef?: RefObject<number>;
  onFail: () => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const failRef = useRef(onFail);
  useEffect(() => {
    failRef.current = onFail;
  }, [onFail]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const gl = canvas.getContext("webgl", {
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: "high-performance",
    }) as WebGLRenderingContext | null;
    if (!gl) {
      failRef.current();
      return;
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 640;
    const vs = compile(gl, gl.VERTEX_SHADER, VERT);
    const fs = compile(gl, gl.FRAGMENT_SHADER, frag(small ? 40 : 56));
    if (!vs || !fs) {
      failRef.current();
      return;
    }
    const prog = gl.createProgram();
    if (!prog) {
      failRef.current();
      return;
    }
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      failRef.current();
      return;
    }
    gl.useProgram(prog);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const U = (name: string) => gl.getUniformLocation(prog, name);
    const uRes = U("uRes");
    const uCenter = U("uCenter");
    const uScale = U("uScale");
    const uYaw = U("uYaw");
    const uPitch = U("uPitch");
    const uExplode = U("uExplode");
    const uTime = U("uTime");
    const uSep = U("uSep");

    let raf = 0;
    let running = false;
    let visible = true;
    let lastDraw = 0;
    const start = performance.now();
    let yaw = 0.42;
    let pitch = -0.52;
    let pointerYaw = 0;
    let pointerPitch = 0;
    let cssW = 0;
    let cssH = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      cssW = rect.width;
      cssH = rect.height;
      /* Render below CSS resolution: raymarching is fragment-bound
         and the soft upscale reads photographic, not pixelated. */
      const scale = cssW < 640 ? 0.62 : cssW < 1024 ? 0.72 : 0.8;
      canvas.width = Math.max(2, Math.round(cssW * scale));
      canvas.height = Math.max(2, Math.round(cssH * scale));
      gl.viewport(0, 0, canvas.width, canvas.height);
      if (reduced) draw(0);
    };

    const draw = (now: number) => {
      if (!cssW || !cssH) return;
      const wide = cssW >= 1024;
      const mid = !wide && cssW >= 640;
      const aspect = cssW / cssH;
      /* Same placement as the canvas aperture: right on desktop,
         top on mobile so copy sits in a clear zone. */
      const cx = wide ? 0.52 * aspect : mid ? 0.26 * aspect : 0.18 * aspect;
      const cy = wide ? -0.04 : mid ? 0.44 : 0.52;
      const R = wide
        ? Math.min(1.2, 0.76 * aspect)
        : mid
          ? (cssW * 0.42) / (cssH / 2)
          : (cssW * 0.5) / (cssH / 2);
      const sceneP = progressRef?.current ?? 0;
      const explode = sceneP * sceneP * (3 - 2 * sceneP);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uCenter, cx, cy);
      gl.uniform1f(uScale, R * (wide ? 0.74 : 0.7));
      gl.uniform1f(uYaw, yaw);
      gl.uniform1f(uPitch, pitch);
      gl.uniform1f(uExplode, explode);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform1f(uSep, 0.125 + explode * 0.13);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      if (!running) return;
      if (now - lastDraw >= 33) {
        lastDraw = now;
        const sceneP = progressRef?.current ?? 0;
        const targetYaw = 0.42 + pointerYaw - sceneP * 1.02;
        const targetPitch = -0.52 + pointerPitch + sceneP * 0.22;
        yaw += (targetYaw - yaw) * 0.07;
        pitch += (targetPitch - pitch) * 0.07;
        draw(now);
      }
      raf = requestAnimationFrame(frame);
    };
    const startLoop = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const onPointer = (e: PointerEvent) => {
      pointerYaw = (e.clientX / window.innerWidth - 0.5) * -0.55;
      pointerPitch = (e.clientY / window.innerHeight - 0.5) * -0.34;
    };
    const onVisibility = () => (document.hidden ? stop() : startLoop());
    const onLost = (e: Event) => {
      e.preventDefault();
      stop();
      failRef.current();
    };

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    canvas.addEventListener("webglcontextlost", onLost);
    if (reduced) {
      draw(0);
      return () => {
        ro.disconnect();
        canvas.removeEventListener("webglcontextlost", onLost);
      };
    }
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) startLoop();
      else stop();
    });
    io.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    startLoop();
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("webglcontextlost", onLost);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [progressRef]);

  return <canvas ref={ref} className={className} aria-hidden="true" data-hero-gl="true" />;
}
