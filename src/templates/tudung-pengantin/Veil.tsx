"use client";

import { useEffect, useRef, useState } from "react";
import { useOpening } from "@/components/invitation/opening";
import s from "./template.module.css";

/**
 * Tudung tile yang digambar langsung di HP tamu (WebGL), jadi lipatannya ikut mengumpul saat tersingkap.
 * Kainnya sebuah permukaan (u ke samping, v ke bawah) dengan dua bentuk: tertutup dan tersingkap.
 * Kalau WebGL tidak tersedia, dua gambar diam dipakai sebagai gantinya.
 */

const DIR = "/templates/tudung-pengantin";
/** Bidang gambar dalam satuan adegan: lebar 2,7 dan tinggi 3,1, tepi atasnya 1,05 di atas titik nol. */
const VIEW = { w: 2.7, h: 3.1, top: 1.05 };
const OPEN_MS = 2300;
const COLS = 240;
const ROWS = 90;

const SHAPE = `#version 300 es
precision highp float;
uniform float e, t, sway;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 4375.85); }
float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + 1.), f.x), f.y) * 2. - 1.; }
float fold(float u, float v, float k, float q){ return pow(.5 + .5 * sin(u * k + 1.5 * n(vec2(u * 5. + q, v * 1.6)) + q), 1.6); }
float depth(vec2 p){ return .17 * fold(p.x, p.y, 34., 2.) * (.35 + .65 * p.y) + .05 * fold(p.x, p.y, 71., 5.); }
float lag(float v, float d){ float q = clamp(e * 1.42 - .3 * v - .12 * d, 0., 1.); return q * q * (3. - 2. * q); }
vec2 place(vec2 p, float side){
  float u = p.x, v = p.y, c = u - .5, d = abs(c) * 2.;
  float half_ = .14 + .93 * (1. - exp(-3.4 * v)) / .967, drop = 2.6 + .045 * sin(u * 28.27) + .12 * cos(c * 3.);
  vec2 shut = vec2(c * 2. * half_, .9 - v * drop);
  float y = .9 - v * 2.6, k = (y + .15) / 1.06, inner = y > -.15 ? sqrt(max(0., 1. - k * k)) * .83 : .83 - .05 * sin((-.15 - y) * 1.5);
  vec2 open = vec2(side * (inner * .97 + d * (.13 + .25 * pow(v, .7))), y - .05 * d * v + .018 * sin(d * 19.));
  float q = lag(v, 1. - d);
  vec2 r = mix(shut, open, q);
  r.y += .16 * sin(q * 3.1416) * v * (1. - d * .5);
  r.x += sway * v * v * (.02 * sin(t * 1.1 + v * 2.6 + u * 3.) + .008 * sin(t * 2.3 + u * 9.));
  return r;
}
vec4 project(vec2 p){ return vec4(p.x / 1.35, (p.y - 1.05) / 1.55 + 1., 0, 1); }
`;

const CLOTH_VERT = `${SHAPE}
in vec3 a; uniform vec2 shift; out vec2 p;
void main(){ p = a.xy; gl_Position = project(place(a.xy, a.z) + shift); }`;

const CLOTH_FRAG = `${SHAPE}
in vec2 p; uniform float unit, dark; uniform sampler2D lace; out vec4 o;
void main(){
  if (dark > 0.) { o = vec4(vec3(.1, .06, .045) * dark, dark); return; }
  float z = depth(p), slope = dFdx(z) * unit, edge = smoothstep(.983, .988, p.y);
  float tight = clamp(length(vec2(dFdx(p.x), dFdy(p.x))) * unit * 1.9, .7, 2.6);
  float al = .125 * tight + min(abs(slope), 3.) * .27 + edge * .3;
  float l = p.y > .775 ? texture(lace, vec2(p.x, (p.y - .775) / .215)).r : 0.;
  al = min(.93, al + l * .62 * (1. - al));
  float lit = clamp(.8 - slope * .16 + l * .3, 0., 1.);
  vec3 c = mix(vec3(.77, .735, .71), vec3(1., .992, .975), lit);
  al *= smoothstep(0., .012, p.y);
  o = vec4(c * al, al);
}`;

const BEAD_VERT = `${SHAPE}
in vec4 a; uniform float unit; 
void main(){ gl_Position = project(place(a.xy, a.z)); gl_PointSize = max(2.2, a.w * unit); }`;

const BEAD_FRAG = `#version 300 es
precision highp float; out vec4 o;
void main(){ vec2 q = gl_PointCoord * 2. - 1.; float r = length(q), a = 1. - smoothstep(.78, 1., r); float hi = 1. - smoothstep(0., .5, length(q + vec2(.32, .36)));
  vec3 c = mix(vec3(.74, .68, .63), vec3(.99, .965, .93), 1. - smoothstep(-.2, 1.1, dot(q, vec2(.55, .7)) + r * .4)) + hi * .2; o = vec4(min(c, 1.) * a, a); }`;

function start(canvas: HTMLCanvasElement, lace: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true, premultipliedAlpha: true });
  if (!gl) return null;
  const program = (vert: string, frag: string) => {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vert], [gl.FRAGMENT_SHADER, frag]] as const) {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      gl.attachShader(p, sh);
    }
    gl.bindAttribLocation(p, 0, "a");
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
  };
  const cloth = program(CLOTH_VERT, CLOTH_FRAG);
  const bead = program(BEAD_VERT, BEAD_FRAG);
  if (!cloth || !bead) return null;

  // dua belahan kain, terpisah tepat di tengah
  const grid: number[] = [];
  const index: number[] = [];
  for (const side of [-1, 1]) {
    const base = grid.length / 3;
    for (let j = 0; j <= ROWS; j++)
      for (let i = 0; i <= COLS / 2; i++) grid.push(0.5 + (side * i) / COLS, j / ROWS, side);
    const w = COLS / 2 + 1;
    for (let j = 0; j < ROWS; j++)
      for (let i = 0; i < COLS / 2; i++) {
        const q = base + j * w + i;
        index.push(q, q + 1, q + w, q + 1, q + w + 1, q + w);
      }
  }
  // mutiara: sederet di tepi bawah, sisanya tersebar
  const beads: number[] = [];
  let seed = 11;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 92; i++) beads.push((i + 0.5) / 92, 0.995, i < 46 ? -1 : 1, 0.027);
  for (let i = 0; i < 74; i++) {
    const u = random();
    beads.push(u, 0.22 + 0.6 * random(), u < 0.5 ? -1 : 1, 0.018);
  }
  const buffer = (data: Float32Array | Uint32Array, target: number) => {
    const b = gl.createBuffer();
    gl.bindBuffer(target, b);
    gl.bufferData(target, data, gl.STATIC_DRAW);
    return b;
  };
  const gridBuffer = buffer(new Float32Array(grid), gl.ARRAY_BUFFER);
  const beadBuffer = buffer(new Float32Array(beads), gl.ARRAY_BUFFER);
  buffer(new Uint32Array(index), gl.ELEMENT_ARRAY_BUFFER);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, lace);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.enableVertexAttribArray(0);
  const at = (p: WebGLProgram, name: string) => gl.getUniformLocation(p, name);
  const u = { e: at(cloth, "e"), t: at(cloth, "t"), sway: at(cloth, "sway"), unit: at(cloth, "unit"), dark: at(cloth, "dark"), shift: at(cloth, "shift") };
  const k = { e: at(bead, "e"), t: at(bead, "t"), sway: at(bead, "sway"), unit: at(bead, "unit") };

  return (e: number, t: number, sway: number) => {
    const ratio = Math.min(2, window.devicePixelRatio || 1);
    const w = Math.round(canvas.clientWidth * ratio);
    const h = Math.round(canvas.clientHeight * ratio);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    const unit = w / VIEW.w;
    gl.useProgram(cloth);
    gl.bindBuffer(gl.ARRAY_BUFFER, gridBuffer);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.uniform1f(u.e, e);
    gl.uniform1f(u.t, t);
    gl.uniform1f(u.sway, sway);
    gl.uniform1f(u.unit, unit);
    // bayangan tipis di dinding dan foto, lalu kainnya
    gl.uniform1f(u.dark, 0.05);
    for (const d of [0.025, 0.05, 0.075]) {
      gl.uniform2f(u.shift, d * 0.8, -d);
      gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);
    }
    gl.uniform1f(u.dark, 0);
    gl.uniform2f(u.shift, 0, 0);
    gl.drawElements(gl.TRIANGLES, index.length, gl.UNSIGNED_INT, 0);
    gl.useProgram(bead);
    gl.bindBuffer(gl.ARRAY_BUFFER, beadBuffer);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
    gl.uniform1f(k.e, e);
    gl.uniform1f(k.t, t);
    gl.uniform1f(k.sway, sway);
    gl.uniform1f(k.unit, unit);
    gl.drawArrays(gl.POINTS, 0, beads.length / 4);
  };
}

/* eslint-disable @next/next/no-img-element */
export function Veil() {
  const { opened } = useOpening();
  const canvas = useRef<HTMLCanvasElement>(null);
  const openedRef = useRef(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    openedRef.current = opened;
  }, [opened]);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches || el.closest("[data-moving]")?.getAttribute("data-moving") === "false";
    const lace = new Image();
    let raf = 0;
    let gone = false;
    lace.onload = () => {
      const draw = gone ? null : start(el, lace);
      if (!draw) return;
      let from = 0;
      let drawn = "";
      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        if (openedRef.current && !from) from = now;
        const p = from ? Math.min(1, (now - from) / OPEN_MS) : 0;
        // Diam saat halaman digulir, supaya gulirnya tetap mulus dan baterai hemat.
        const calm = still || window.scrollY > 4;
        const key = `${p} ${el.clientWidth} ${el.clientHeight}`;
        if (calm && drawn === key) return;
        drawn = key;
        draw(p, still ? 0 : now / 1000, still ? 0 : 1);
      };
      raf = requestAnimationFrame(frame);
      setLive(true);
    };
    lace.src = `${DIR}/sulam.webp`;
    const lost = () => setLive(false);
    el.addEventListener("webglcontextlost", lost);
    return () => {
      gone = true;
      cancelAnimationFrame(raf);
      el.removeEventListener("webglcontextlost", lost);
    };
  }, []);

  return (
    <div className={s.veil} data-live={live}>
      <img className={s.veilShut} src={`${DIR}/tudung.webp`} alt="" />
      <img className={s.veilOpen} src={`${DIR}/tudung-buka.webp`} alt="" loading="lazy" />
      <canvas ref={canvas} data-el="veil" aria-hidden="true" />
    </div>
  );
}
