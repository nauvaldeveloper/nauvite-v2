"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useOpening } from "@/components/invitation/opening";
import s from "./couple.module.css";

/**
 * Ilustrasi yang kainnya bergerak, dipakai tema adat dengan `heroArt` (lihat india-mahal, india-gulabi).
 *
 * Kain digerakkan WebGL: peta `*-gerak.png` menandai bagian yang boleh bergeser
 * (merah: kerudung/selendang, hijau: kalungan bunga, biru: ujung kain). Tanpa WebGL atau saat
 * tamu mematikan animasi, gambar diamnya yang tampil. Gambar diolah dengan
 * olah-pengantin.py di aset-mentah/<tema>/.
 */

const VERT = `attribute vec2 p;varying vec2 u;void main(){u=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;varying vec2 u;uniform sampler2D a,m;uniform float t,w,r;
void main(){vec3 k=texture2D(m,u).rgb;
float v=k.r*w*(.0085*sin(t*1.35-u.y*7.)+.0045*sin(t*2.3-u.y*13.+u.x*5.));
float g=k.g*(.0075*w*sin(t*1.7));
float h=k.b*w*(.0035*sin(t*1.2-u.x*7.));
float y=k.r*w*.0025*sin(t*1.6-u.y*9.)+k.b*.0014*sin(t*1.2-u.x*9.);
gl_FragColor=texture2D(a,u-vec2((v+g+h)*r,y));}`;

/** Memasang tekstur dan mulai menggambar. Mengembalikan fungsi berhenti, atau null kalau WebGL tidak ada. */
function animate(canvas: HTMLCanvasElement, image: HTMLImageElement, map: HTMLImageElement, onFirstFrame: () => void) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  const texture = (unit: number, source: HTMLImageElement, premultiply: boolean, name: string) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, premultiply);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    for (const edge of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, edge, gl.CLAMP_TO_EDGE);
    for (const filter of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, filter, gl.LINEAR);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  };
  texture(0, image, true, "a");
  texture(1, map, false, "m");

  // Resolusi cukup tajam tanpa memberatkan HP
  const height = Math.min(image.naturalHeight, Math.round(canvas.clientHeight * Math.min(devicePixelRatio, 2.5)));
  canvas.height = height;
  canvas.width = Math.round((height * image.naturalWidth) / image.naturalHeight);
  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.uniform1f(gl.getUniformLocation(program, "r"), image.naturalHeight / image.naturalWidth);
  const time = gl.getUniformLocation(program, "t");
  const wind = gl.getUniformLocation(program, "w");

  const start = performance.now();
  let frame = 0;
  let first = true;
  let visible = true;
  const draw = (now: number) => {
    const sec = (now - start) / 1000;
    gl.uniform1f(time, sec);
    // Kain berkibar lebih kuat selama mereka berjalan masuk
    gl.uniform1f(wind, 1 + 1.4 * Math.exp(-Math.max(0, sec - 1.6) / 1.1));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (first) {
      first = false;
      onFirstFrame();
    }
    frame = visible ? requestAnimationFrame(draw) : 0;
  };
  frame = requestAnimationFrame(draw);

  // Berhenti menggambar saat sudah tergulir lewat
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(draw);
  });
  seen.observe(canvas);
  return () => {
    seen.disconnect();
    cancelAnimationFrame(frame);
    visible = false;
  };
}

/** Satu gambar dengan kain bergerak. `src` tanpa akhiran: dipakai `<src>.webp` dan `<src>-gerak.png`. */
export function MovingImage({ src, active, children }: { src: string; active: boolean; children?: ReactNode }) {
  const image = useRef<HTMLImageElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const img = image.current;
    const cv = canvas.current;
    // Ukuran nol: panel ini disembunyikan di ukuran layar sekarang
    if (!active || !img || !cv || !img.clientHeight) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stop: (() => void) | null = null;
    let cancelled = false;
    const map = new Image();
    map.src = `${src}-gerak.png`;
    Promise.all([img.decode(), map.decode()]).then(
      () => {
        if (!cancelled) stop = animate(cv, img, map, () => setLive(true));
      },
      () => {},
    );
    return () => {
      cancelled = true;
      stop?.();
    };
  }, [active, src]);

  return (
    <div className={s.moving} data-live={live}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={image} className={s.still} src={`${src}.webp`} alt="" />
      <canvas ref={canvas} className={s.canvas} />
      {children}
    </div>
  );
}

/** Tanpa `only`: berdua. Dengan `only`: satu orang saja, untuk bagian mempelai yang tanpa foto. */
export type HeroArtProps = { only?: "pria" | "wanita" };

type FigureArt = {
  /** Lebar banding tinggi gambar. */
  ratio: number;
  /** Tinggi terhadap panggung, dalam persen. */
  height: number;
  /** Posisi gambar mata tertutup dalam persen gambar: [atas, kiri, lebar]. */
  blink: readonly [number, number, number];
};

function Figure({ dir, name, art, active }: { dir: string; name: "pria" | "wanita"; art: FigureArt; active: boolean }) {
  const [top, left, width] = art.blink;
  const src = `${dir}/pengantin-${name}`;
  return (
    <div className={`${s.figure} ${s[name]}`} style={{ aspectRatio: art.ratio, height: `${art.height}%` }}>
      <div className={s.walk}>
        <div className={s.lean}>
          <MovingImage src={src} active={active}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className={s.blink} src={`${src}-kedip.webp`} alt="" style={{ top: `${top}%`, left: `${left}%`, width: `${width}%` }} />
          </MovingImage>
        </div>
      </div>
    </div>
  );
}

/**
 * Sepasang pengantin: masuk dari kiri dan kanan setelah undangan dibuka, bertemu di atas
 * hiasan bunga, lalu terus bergerak pelan. Berkas di `dir`: pengantin-pria, pengantin-wanita, rangoli.
 */
export function MovingCouple({
  dir,
  groom,
  bride,
  width,
  label,
  ground = `${dir}/rangoli.webp`,
  only,
}: HeroArtProps & {
  dir: string;
  groom: FigureArt;
  bride: FigureArt;
  /** Lebar panggung terhadap tingginya. */
  width: number;
  label: string;
  /** Hiasan bunga di lantai. Bawaan: rangoli.webp di `dir`. */
  ground?: string;
}) {
  const { opened } = useOpening();
  if (only) {
    const art = only === "pria" ? groom : bride;
    return (
      <div className={`${s.stage} ${s.solo}`} style={{ "--w": art.ratio } as CSSProperties} data-opened={opened} aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className={s.rangoli} src={ground} alt="" />
        <Figure dir={dir} name={only} art={{ ...art, height: 100 }} active={opened} />
      </div>
    );
  }
  return (
    <div className={s.stage} style={{ "--w": width } as CSSProperties} data-opened={opened} role="img" aria-label={label}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className={s.rangoli} src={ground} alt="" />
      <Figure dir={dir} name="pria" art={groom} active={opened} />
      <Figure dir={dir} name="wanita" art={bride} active={opened} />
    </div>
  );
}
