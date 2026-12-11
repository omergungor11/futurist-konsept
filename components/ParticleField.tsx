"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const backgroundVertex = `#version 300 es
in vec2 aPosition;
out vec2 vUv;
void main() {
  vUv = aPosition * 0.5 + 0.5;
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const backgroundFragment = `#version 300 es
precision highp float;
in vec2 vUv;
uniform vec2 uResolution;
uniform float uTime;
out vec4 outColor;

vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

float hash21(vec2 p) {
  return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453123);
}

void main() {
  vec2 uv = vUv;
  vec2 p = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
  float t = uTime * 0.03;

  float n1 = snoise(vec3(p * 1.1, t)) * 0.5 + 0.5;
  float n2 = snoise(vec3(p * 0.7 + 4.0, t * 1.4)) * 0.5 + 0.5;
  float n3 = snoise(vec3(p * 0.9 - 2.0, t)) * 0.5 + 0.5;

  vec3 color = vec3(0.012, 0.027, 0.04);
  color += vec3(0.10, 0.35, 0.40) * pow(n1, 3.0) * 0.20;
  color += vec3(0.05, 0.22, 0.42) * pow(n2, 3.0) * 0.22;
  color += vec3(0.28, 0.38, 0.09) * pow(n3, 4.0) * 0.10;

  float vignette = 1.0 - smoothstep(0.35, 1.35, length(p));
  color *= mix(0.55, 1.0, vignette);

  float distanceFromCenter = length(uv - 0.5);
  float fringe = 0.0035 * smoothstep(0.1, 0.75, distanceFromCenter);
  float grain = hash21(uv * uResolution + fract(uTime) * 100.0) - 0.5;
  color += vec3(grain * 0.035);
  color.r += fringe * n2 * 0.12;
  color.b -= fringe * n1 * 0.12;
  outColor = vec4(max(color, vec3(0.0)), 1.0);
}`;

const particleVertex = `#version 300 es
precision highp float;
in vec3 aLogo;
in vec4 aRandom;
in vec3 aColor;
uniform vec2 uResolution;
uniform vec2 uViewSize;
uniform vec2 uBaseOffset;
uniform vec2 uPointer;
uniform float uFit;
uniform float uTime;
uniform float uIntro;
uniform float uScroll;
uniform float uDisperse;
uniform float uSpread;
uniform float uBrightness;
uniform float uBreathe;
uniform float uFlowStrength;
out vec3 vColor;
out float vAlpha;

vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 curlNoise(vec3 p) {
  float e = 0.1;
  float n1 = snoise(p + vec3(0.0, e, 0.0));
  float n2 = snoise(p - vec3(0.0, e, 0.0));
  float n3 = snoise(p + vec3(0.0, 0.0, e));
  float n4 = snoise(p - vec3(0.0, 0.0, e));
  float n5 = snoise(p + vec3(e, 0.0, 0.0));
  float n6 = snoise(p - vec3(e, 0.0, 0.0));
  vec3 curl = vec3((n1 - n2) - (n3 - n4), (n3 - n4) - (n5 - n6), (n5 - n6) - (n1 - n2));
  return normalize(curl + vec3(0.00001));
}

void main() {
  float progress = clamp(uIntro * (1.35 + aRandom.w * 0.5) - aRandom.x * 0.35, 0.0, 1.0);
  float formation = 1.0 - pow(1.0 - progress, 3.0);

  vec3 localTarget = aLogo;
  float t = uTime * mix(0.14, 0.055, uDisperse);
  vec3 breathe = curlNoise(localTarget * 1.6 + vec3(t))
    * (0.018 + 0.05 * aRandom.w) * uBreathe;
  vec3 target = localTarget + breathe;

  float a1 = aRandom.x * 6.28318;
  float a2 = aRandom.y * 3.14159;
  float radius = 1.6 + aRandom.z * 1.4;
  vec3 scattered = vec3(sin(a2) * cos(a1), cos(a2), sin(a2) * sin(a1)) * radius;

  vec3 drift = curlNoise(target * 0.7 - vec3(t * 0.6))
    * (1.1 + aRandom.y) * (1.0 + uSpread * 0.2);
  vec3 field = target * uSpread * (0.55 + aRandom.z * 0.9) + drift;
  vec3 position = mix(scattered, target, formation);
  position = mix(position, field, uDisperse);
  position.y += uScroll * (0.25 + aRandom.y * 0.35);
  position *= uFit;
  position.xy += uBaseOffset * (1.0 - uDisperse);

  vec2 pointerWorld = uPointer * uViewSize * 0.5;
  vec2 pointerDelta = position.xy - pointerWorld;
  float pointerInfluence = exp(-length(pointerDelta) * 2.4) * uFlowStrength;
  position.xy += normalize(pointerDelta + vec2(0.00001)) * pointerInfluence * 0.12;

  float viewDepth = max(0.25, 3.2 - position.z);
  vec2 clipPosition = position.xy * (6.4 / (uViewSize * viewDepth));
  gl_Position = vec4(clipPosition, 0.0, 1.0);
  float pointSize = (1.4 + aRandom.w * 2.6) * (uResolution.y / 300.0);
  gl_PointSize = pointSize / viewDepth;
  vColor = aColor.rgb;
  vAlpha = progress * (0.55 + aRandom.w * 0.45) * uBrightness * mix(1.0, 0.5, uDisperse);
}`;

const particleFragment = `#version 300 es
precision highp float;
in vec3 vColor;
in float vAlpha;
out vec4 outColor;
void main() {
  float radius = length(gl_PointCoord - 0.5);
  float disc = 1.0 - smoothstep(0.08, 0.5, radius);
  float core = (1.0 - smoothstep(0.0, 0.22, radius)) * 0.85;
  float alpha = (disc * 0.55 + core) * vAlpha;
  if (alpha < 0.003) discard;
  outColor = vec4(vColor * (1.0 + core * 0.9), alpha);
}`;

type Uniforms = Record<string, WebGLUniformLocation | null>;

function compileShader(gl: WebGL2RenderingContext, type: number, source: string) {
  const shader = gl.createShader(type);
  if (!shader) throw new Error("WebGL shader could not be created");
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const message = gl.getShaderInfoLog(shader) || "Unknown shader error";
    gl.deleteShader(shader);
    throw new Error(message);
  }
  return shader;
}

function createProgram(gl: WebGL2RenderingContext, vertex: string, fragment: string) {
  const program = gl.createProgram();
  if (!program) throw new Error("WebGL program could not be created");
  const vertexShader = compileShader(gl, gl.VERTEX_SHADER, vertex);
  const fragmentShader = compileShader(gl, gl.FRAGMENT_SHADER, fragment);
  gl.attachShader(program, vertexShader);
  gl.attachShader(program, fragmentShader);
  gl.linkProgram(program);
  gl.deleteShader(vertexShader);
  gl.deleteShader(fragmentShader);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    const message = gl.getProgramInfoLog(program) || "Unknown program error";
    gl.deleteProgram(program);
    throw new Error(message);
  }
  return program;
}

function getUniforms(gl: WebGL2RenderingContext, program: WebGLProgram, names: string[]): Uniforms {
  return Object.fromEntries(names.map((name) => [name, gl.getUniformLocation(program, name)]));
}

export default function ParticleField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
    if (!canvas || !gl) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const pointer = { x: 0, y: 0 };
    const homeRoute = pathname === "/";
    let width = 1;
    let height = 1;
    let dpr = 1;
    let scrollY = window.scrollY;
    let frame = 0;
    let pointCount = 0;
    let startedAt = performance.now();
    let previousFrame = performance.now();
    let introProgress = reducedMotion.matches ? 1 : 0;
    let easedScroll = 0;
    let easedDisperse = homeRoute ? 0 : 1;
    let pointBuffer: WebGLBuffer | null = null;

    try {
      const bgProgram = createProgram(gl, backgroundVertex, backgroundFragment);
      const pointsProgram = createProgram(gl, particleVertex, particleFragment);
      const bgUniforms = getUniforms(gl, bgProgram, ["uResolution", "uTime"]);
      const pointUniforms = getUniforms(gl, pointsProgram, [
        "uResolution",
        "uViewSize",
        "uBaseOffset",
        "uPointer",
        "uFit",
        "uTime",
        "uIntro",
        "uScroll",
        "uDisperse",
        "uSpread",
        "uBrightness",
        "uBreathe",
        "uFlowStrength",
      ]);

      const quad = gl.createBuffer();
      if (!quad) return;
      gl.bindBuffer(gl.ARRAY_BUFFER, quad);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
        gl.STATIC_DRAW,
      );

      const resize = () => {
        width = window.innerWidth;
        height = window.innerHeight;
        const mobile = width <= 768;
        dpr = Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 2);
        canvas.width = Math.max(1, Math.round(width * dpr));
        canvas.height = Math.max(1, Math.round(height * dpr));
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
        gl.viewport(0, 0, canvas.width, canvas.height);
      };

      const setAttribute = (program: WebGLProgram, name: string, size: number, stride: number, offset: number) => {
        const location = gl.getAttribLocation(program, name);
        if (location < 0 || !pointBuffer) return;
        gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
        gl.enableVertexAttribArray(location);
        gl.vertexAttribPointer(location, size, gl.FLOAT, false, stride, offset);
      };

      const onPointerMove = (event: PointerEvent) => {
        pointer.x = (event.clientX / Math.max(width, 1)) * 2 - 1;
        pointer.y = 1 - (event.clientY / Math.max(height, 1)) * 2;
      };
      const onPointerLeave = () => {
        pointer.x = 4;
        pointer.y = 4;
      };
      const onScroll = () => {
        scrollY = window.scrollY;
      };

      const mark = new Image();
      mark.onload = () => {
        const sampleSize = 300;
        const scratch = document.createElement("canvas");
        scratch.width = sampleSize;
        scratch.height = sampleSize;
        const scratchContext = scratch.getContext("2d", { willReadFrequently: true });
        if (!scratchContext) return;
        scratchContext.drawImage(mark, 0, 0, sampleSize, sampleSize);
        const pixels = scratchContext.getImageData(0, 0, sampleSize, sampleSize).data;
        const points: number[] = [];

        for (let y = 0; y < sampleSize; y += 1) {
          for (let x = 0; x < sampleSize; x += 1) {
            const pixel = (y * sampleSize + x) * 4;
            const alpha = pixels[pixel + 3];
            if (alpha < 110) continue;

            const randomX = Math.random();
            const randomY = Math.random();
            const randomZ = Math.random();
            const randomW = Math.random();

            points.push(
              (x / sampleSize - 0.5) * 2,
              -(y / sampleSize - 0.5) * 2,
              (Math.random() - 0.5) * 0.14,
              randomX,
              randomY,
              randomZ,
              randomW,
              pixels[pixel] / 255,
              pixels[pixel + 1] / 255,
              pixels[pixel + 2] / 255,
            );
          }
        }

        pointCount = points.length / 10;
        if (pointBuffer) gl.deleteBuffer(pointBuffer);
        pointBuffer = gl.createBuffer();
        if (!pointBuffer) return;
        gl.bindBuffer(gl.ARRAY_BUFFER, pointBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(points), gl.STATIC_DRAW);
        startedAt = performance.now();
        introProgress = reducedMotion.matches ? 1 : 0;
      };
      mark.src = "/logo.png";

      const render = (now: number) => {
        const mobile = width <= 768;
        const time = reducedMotion.matches ? 0 : (now - startedAt) / 1000;
        const rawScroll = Math.min(1, Math.max(0, scrollY / Math.max(height, 1)));
        const dt = Math.min(0.1, Math.max(0.001, (now - previousFrame) / 1000));
        previousFrame = now;
        const introTarget = reducedMotion.matches || time >= 0.35 ? 1 : 0;
        introProgress += (introTarget - introProgress) * (1 - Math.exp(-2.2 * dt));
        easedScroll += (rawScroll - easedScroll) * (1 - Math.exp(-5 * dt));
        const targetDisperse = homeRoute ? Math.min(1, easedScroll * 1.15) : 1;
        const easingRate = targetDisperse > easedDisperse ? (homeRoute ? 5 : 1.3) : 3.2;
        easedDisperse += (targetDisperse - easedDisperse) * (1 - Math.exp(-easingRate * dt));
        const viewHeight = 2 * 3.2 * Math.tan(Math.PI / 8);
        const viewWidth = viewHeight * (width / Math.max(height, 1));
        const fit = Math.min(1, Math.min(viewWidth, viewHeight) / 2.6) * (mobile ? 0.6 : 1);
        const spread = Math.max(viewWidth, viewHeight) * 0.8 / Math.max(0.0001, fit);
        const baseX = mobile ? 0 : viewWidth * 0.18;
        const baseY = mobile ? viewHeight * 0.32 : 0;

        gl.disable(gl.BLEND);
        gl.useProgram(bgProgram);
        const position = gl.getAttribLocation(bgProgram, "aPosition");
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.enableVertexAttribArray(position);
        gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
        gl.uniform2f(bgUniforms.uResolution, canvas.width, canvas.height);
        gl.uniform1f(bgUniforms.uTime, time);
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        if (pointCount && pointBuffer) {
          gl.useProgram(pointsProgram);
          gl.uniform2f(pointUniforms.uResolution, canvas.width, canvas.height);
          gl.uniform2f(pointUniforms.uViewSize, viewWidth, viewHeight);
          gl.uniform2f(pointUniforms.uBaseOffset, baseX, baseY);
          gl.uniform2f(pointUniforms.uPointer, pointer.x, pointer.y);
          gl.uniform1f(pointUniforms.uFit, fit);
          gl.uniform1f(pointUniforms.uTime, time);
          gl.uniform1f(pointUniforms.uIntro, introProgress);
          gl.uniform1f(pointUniforms.uScroll, easedScroll);
          gl.uniform1f(pointUniforms.uDisperse, easedDisperse);
          gl.uniform1f(pointUniforms.uSpread, spread);
          gl.uniform1f(pointUniforms.uBrightness, mobile ? 0.52 : 0.9);
          gl.uniform1f(pointUniforms.uBreathe, mobile ? 0.5 : 1.0);
          gl.uniform1f(pointUniforms.uFlowStrength, finePointer ? 0.22 : 0.0);

          const stride = 10 * Float32Array.BYTES_PER_ELEMENT;
          setAttribute(pointsProgram, "aLogo", 3, stride, 0);
          setAttribute(pointsProgram, "aRandom", 4, stride, 3 * Float32Array.BYTES_PER_ELEMENT);
          setAttribute(pointsProgram, "aColor", 3, stride, 7 * Float32Array.BYTES_PER_ELEMENT);
          gl.enable(gl.BLEND);
          gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
          gl.drawArrays(gl.POINTS, 0, pointCount);
        }

        frame = window.requestAnimationFrame(render);
      };

      resize();
      frame = window.requestAnimationFrame(render);
      window.addEventListener("resize", resize, { passive: true });
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("resize", resize);
        window.removeEventListener("pointermove", onPointerMove);
        window.removeEventListener("pointerleave", onPointerLeave);
        window.removeEventListener("scroll", onScroll);
        gl.deleteBuffer(quad);
        if (pointBuffer) gl.deleteBuffer(pointBuffer);
        gl.deleteProgram(bgProgram);
        gl.deleteProgram(pointsProgram);
      };
    } catch (error) {
      console.error("Particle canvas could not start", error);
      return;
    }
  }, [pathname]);

  return <canvas aria-hidden="true" className="particle-field" ref={canvasRef} />;
}
