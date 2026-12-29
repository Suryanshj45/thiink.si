"use client";

import { useEffect, useRef, type RefObject } from "react";

/**
 * The complex plane, drawn in light (v8) — thiink's hero object
 * redesigned to match the site's silence. The v6 instrument (thick
 * metal bands, barrel, solid glass pillars with sphere dots)
 * read as a toy against the quiet serif type, so it is gone.
 *
 * What remains is mathematical and minimal: hairline glass rings at
 * varied depth, one large faint glass disc carrying the Euler
 * spiral e^{iθ} as a fine lit filament with the point e^{iπ} = −1
 * marked, hairline Re/Im axes, a tilted orbit ring, and the twin
 * iota as two vertical light traces — amber human, cyan machine —
 * each ending in a point of light, not a block. Raymarched SDF,
 * procedural studio environment, fresnel sheen on the glass,
 * refraction through the disc. No library, no asset, nothing copied.
 *
 * Contract: render scale < 1 (soft upscale reads photographic and
 * halves fragment cost), ~30fps cap, pauses off-screen / hidden
 * tab, one static frame under prefers-reduced-motion, decorative
 * aria-hidden. Any failure (no WebGL, shader compile, context
 * lost) calls onFail and the caller swaps in the canvas version.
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

/* Desaturated human/machine ramp — colour as a whisper, snow leads. */
const vec3 AMBER = vec3(0.92, 0.68, 0.46);
const vec3 ROSE = vec3(0.88, 0.62, 0.72);
const vec3 CYAN = vec3(0.52, 0.82, 0.88);
const vec3 SNOW = vec3(0.95, 0.94, 0.92);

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
float sdCapsule(vec3 p, vec3 a, vec3 b, float r) {
  vec3 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
  return length(pa - ba * h) - r;
}

/* Scene SDF. Returns (distance, material):
   1 hairline ring, 2 glass disc, 3 amber light trace,
   4 cyan light trace, 5 orbit filament, 6 axis hairline,
   7 origin point. */
vec2 map(vec3 p) {
  vec3 q = rotY(uYaw) * rotX(uPitch) * p;
  float ex = uExplode;
  vec2 res = vec2(1e5, 0.0);
  /* Hairline rings, each at its own depth; scroll separates them
     along z like pages of the plane lifting apart. */
  float radii[6];
  radii[0] = 0.30; radii[1] = 0.46; radii[2] = 0.62;
  radii[3] = 0.78; radii[4] = 0.93; radii[5] = 1.06;
  for (int i = 0; i < 6; i++) {
    float fi = float(i);
    float z = (-0.34 + fi * 0.136) * (1.0 + ex * 1.7);
    float tube = i == 5 ? 0.0040 : 0.0023 + fi * 0.00028;
    float d = sdTorus(q - vec3(0.0, 0.0, z), radii[i], tube);
    if (d < res.x) res = vec2(d, 1.0);
  }
  /* One large, faint glass disc behind the rings — the plane itself. */
  float glass = sdCylinderZ(q - vec3(0.0, 0.0, -0.46 - ex * 0.34), 0.94, 0.005);
  if (glass < res.x) res = vec2(glass, 2.0);
  /* Re / Im axes: hairlines through the origin, in the ring plane. */
  float axis = min(
    sdCapsule(q, vec3(-1.06, 0.0, 0.02), vec3(1.06, 0.0, 0.02), 0.0021),
    sdCapsule(q, vec3(0.0, -1.06, 0.02), vec3(0.0, 1.06, 0.02), 0.0021));
  if (axis < res.x) res = vec2(axis, 6.0);
  /* Tilted orbit filament, slowly precessing. */
  vec3 oq = rotX(0.62 + sin(uTime * 0.07) * 0.08) * rotY(uTime * 0.045) * q;
  float orbit = sdTorus(oq - vec3(0.0, 0.0, 0.06), 0.55, 0.0020);
  if (orbit < res.x) res = vec2(orbit, 5.0);
  /* Origin point. */
  float origin = length(q - vec3(0.0, 0.0, 0.02)) - 0.011;
  if (origin < res.x) res = vec2(origin, 7.0);
  /* Twin iota light traces, foreground and unrotated so they stand
     while the plane turns behind them: a fine vertical filament of
     light ending in a point — the letter i drawn, not built. */
  for (int i = 0; i < 2; i++) {
    float sgn = i == 0 ? -1.0 : 1.0;
    float trace = sdCapsule(p,
      vec3(sgn * uSep, -0.44, 0.72), vec3(sgn * uSep, 0.27, 0.72), 0.0052);
    float point = length(p - vec3(sgn * uSep, 0.415, 0.72)) - 0.0165;
    float d = min(trace, point);
    if (d < res.x) res = vec2(d, i == 0 ? 3.0 : 4.0);
  }
  return res;
}

vec3 calcNormal(vec3 p) {
  vec2 e = vec2(0.0014, -0.0014);
  return normalize(
    e.xyy * map(p + e.xyy).x + e.yyx * map(p + e.yyx).x +
    e.yxy * map(p + e.yxy).x + e.xxx * map(p + e.xxx).x);
}

/* Procedural studio environment: dark room, warm window left
   (human), cyan window right (machine), soft top light. Only the
   glass and ring edges catch it — quietly. */
vec3 env(vec3 d) {
  vec3 col = mix(vec3(0.012, 0.014, 0.02), vec3(0.04, 0.048, 0.068),
                 smoothstep(-0.7, 0.9, d.y));
  float warm = pow(max(dot(d, normalize(vec3(-0.75, 0.35, 0.55))), 0.0), 7.0);
  float cool = pow(max(dot(d, normalize(vec3(0.8, 0.15, 0.5))), 0.0), 7.0);
  float top = pow(max(dot(d, normalize(vec3(-0.25, 0.95, 0.35))), 0.0), 22.0);
  float streak = smoothstep(0.988, 0.999,
      dot(d, normalize(vec3(-0.45, 0.62, 0.64))));
  col += AMBER * warm * 0.4 + CYAN * cool * 0.36;
  col += SNOW * top * 0.7;
  col += vec3(1.0, 0.99, 0.96) * streak * 1.9;
  return col;
}

void main() {
  vec2 uv = (gl_FragCoord.xy / uRes) * 2.0 - 1.0;
  uv.x *= uRes.x / uRes.y;
  vec2 q = (uv - uCenter) / uScale;
  vec3 ro = vec3(0.0, 0.0, 3.4);
  vec3 rd = normalize(vec3(q * 0.32, -1.0));

  /* Ambient: a breath of colour behind the plane, a soft shadow
     beneath it, and the halo each light trace casts. Traces sit at
     z = 0.72, so in q-space they project at x = ±uSep / 0.856. */
  float glowL = exp(-length(q - vec2(-0.5, 0.08)) * 2.5);
  float glowR = exp(-length(q - vec2(0.55, 0.04)) * 2.5);
  vec3 bg = AMBER * glowL * 0.032 + CYAN * glowR * 0.03;
  float shadow = exp(-pow((q.y + 1.04) * 3.6, 2.0)) * exp(-pow(q.x * 0.9, 2.0));
  float bgAlpha = clamp(glowL + glowR, 0.0, 1.0) * 0.16 + shadow * 0.42;
  bg *= 1.0 - shadow * 0.7;
  for (int i = 0; i < 2; i++) {
    float sgn = i == 0 ? -1.0 : 1.0;
    vec2 a = vec2(sgn * uSep / 0.856, -0.44 / 0.856);
    vec2 b = vec2(sgn * uSep / 0.856, 0.415 / 0.856);
    vec2 pa = q - a, ba = b - a;
    float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0);
    float halo = exp(-length(pa - ba * h) * 26.0);
    vec3 tint = i == 0 ? AMBER : CYAN;
    bg += tint * halo * 0.085;
    bgAlpha += halo * 0.10;
  }

  float t = 0.0;
  float mat = 0.0;
  bool hit = false;
  for (int i = 0; i < ${steps}; i++) {
    vec3 p = ro + rd * t;
    vec2 h = map(p);
    if (h.x < 0.0016 * (1.0 + t * 0.5)) { hit = true; mat = h.y; break; }
    t += h.x * 0.95;
    if (t > 7.0) break;
  }
  if (!hit) {
    gl_FragColor = vec4(bg, clamp(bgAlpha, 0.0, 1.0));
    return;
  }

  vec3 p = ro + rd * t;
  vec3 n = calcNormal(p);
  vec3 v = -rd;
  float fres = pow(1.0 - max(dot(n, v), 0.0), 5.0);
  fres = 0.04 + 0.96 * fres;
  vec3 keyDir = normalize(vec3(-0.55, 0.75, 0.65));
  float diff = max(dot(n, keyDir), 0.0);
  float spec = pow(max(dot(reflect(-keyDir, n), v), 0.0), 110.0);
  vec3 refl = env(reflect(rd, n));
  vec3 local = rotY(uYaw) * rotX(uPitch) * p;
  float ang = atan(local.y, local.x);
  vec3 col = vec3(0.0);
  float alpha = 1.0;

  if (mat < 1.5) {
    /* Hairline ring: snow edge-light, tinted only where the human /
       machine ramp passes, engraved ticks on the outer ring. */
    vec3 tint = mix(SNOW, ramp(0.5 + 0.5 * cos(ang)), 0.38);
    float tick = smoothstep(0.94, 0.995, sin(ang * 72.0)) *
                 smoothstep(1.03, 1.055, length(local.xy));
    col = tint * (0.10 + diff * 0.34);
    col += refl * (0.22 + fres * 0.7);
    col += SNOW * spec * 1.5;
    col += SNOW * tick * 0.10;
  } else if (mat < 2.5) {
    /* Glass plane: near-invisible until light catches it. The Euler
       spiral is drawn on the glass as a fine filament,
       r = 0.06 + 0.115·θ over three turns, with e^{iπ} marked. */
    float gr = length(local.xy);
    float theta = ang < 0.0 ? ang + 6.28318 : ang;
    float spiral = 0.0;
    for (int k = 0; k < 3; k++) {
      float d = gr - (0.06 + 0.115 * (theta + 6.28318 * float(k)));
      spiral += exp(-d * d / 0.00011);
    }
    spiral = clamp(spiral, 0.0, 1.0) * smoothstep(0.94, 0.80, gr);
    vec2 markPos = vec2(cos(3.14159), sin(3.14159)) * (0.06 + 0.115 * 3.14159);
    float mark = exp(-pow(length(local.xy - markPos), 2.0) / 0.00022);
    float grid = (0.5 + 0.5 * sin(gr * 52.0)) * 0.012;
    vec3 refr = env(refract(rd, n, 1.0 / 1.45));
    col = vec3(0.010, 0.012, 0.017) + refr * 0.22;
    col += refl * (0.05 + fres * 0.85);
    col += SNOW * grid;
    col += ramp(clamp(gr / 0.94, 0.0, 1.0)) * spiral * 0.52;
    col += SNOW * (spiral * 0.10 + mark * 0.75 + spec * 1.2);
    /* Alpha fades at the rim so the plane dissolves into the ink
       instead of ending in a hard black circle. */
    alpha = mix(0.78, 0.22, smoothstep(0.5, 0.94, gr)) + spiral * 0.25 + mark * 0.2;
  } else if (mat < 4.5) {
    /* Iota light trace: filament brightening toward its point. */
    vec3 tint = mat < 3.5 ? AMBER : CYAN;
    float rise = smoothstep(-0.44, 0.42, p.y);
    col = tint * mix(0.30, 1.05, rise);
    col += SNOW * (spec * 1.2 + rise * rise * 0.22);
    col += refl * fres * 0.5;
  } else if (mat < 5.5) {
    /* Orbit filament. */
    col = ramp(clamp(0.5 + p.x * 1.3, 0.0, 1.0)) * 0.24 + SNOW * spec * 0.4;
  } else if (mat < 6.5) {
    /* Axis hairline: present, never loud. */
    col = SNOW * (0.22 + diff * 0.12) + refl * 0.15;
    alpha = 0.55;
  } else {
    /* Origin point. */
    col = SNOW * 0.85 + spec;
  }

  /* Depth fog into the ink + filmic tone map. */
  float fog = smoothstep(2.7, 5.4, t);
  col = mix(col, vec3(0.012, 0.014, 0.02), fog * 0.5);
  col = col * 1.3;
  col = (col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14);
  col = pow(clamp(col, 0.0, 1.0), vec3(0.88));
  alpha = clamp(alpha, 0.0, 1.0);
  gl_FragColor = vec4(col * alpha, alpha);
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
    const fs = compile(gl, gl.FRAGMENT_SHADER, frag(small ? 48 : 64));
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
    /* Near-frontal, slight tilt: a plane of light, not a lens barrel. */
    let yaw = 0.34;
    let pitch = -0.36;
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
      /* Same placement as the canvas version: right on desktop,
         top on mobile so copy sits in a clear zone. */
      const cx = wide ? 0.56 * aspect : mid ? 0.26 * aspect : 0.14 * aspect;
      const cy = wide ? -0.04 : mid ? 0.44 : 0.46;
      const R = wide
        ? Math.min(1.2, 0.76 * aspect)
        : mid
          ? (cssW * 0.42) / (cssH / 2)
          : (cssW * 0.5) / (cssH / 2);
      const sceneP = progressRef?.current ?? 0;
      const explode = sceneP * sceneP * (3 - 2 * sceneP);
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uCenter, cx, cy);
      gl.uniform1f(uScale, R * (wide ? 0.70 : 0.78));
      gl.uniform1f(uYaw, yaw);
      gl.uniform1f(uPitch, pitch);
      gl.uniform1f(uExplode, explode);
      gl.uniform1f(uTime, (now - start) / 1000);
      gl.uniform1f(uSep, 0.115 + explode * 0.14);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const frame = (now: number) => {
      if (!running) return;
      if (now - lastDraw >= 33) {
        lastDraw = now;
        const sceneP = progressRef?.current ?? 0;
        const targetYaw = 0.34 + pointerYaw - sceneP * 0.92;
        const targetPitch = -0.36 + pointerPitch + sceneP * 0.18;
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
      pointerYaw = (e.clientX / window.innerWidth - 0.5) * -0.45;
      pointerPitch = (e.clientY / window.innerHeight - 0.5) * -0.28;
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
