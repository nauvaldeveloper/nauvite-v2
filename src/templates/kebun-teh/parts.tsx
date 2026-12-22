"use client";

import { useEffect, useState, type ReactNode } from "react";
import { useOpening } from "@/components/invitation/opening";
import { IconEnvelope } from "@/components/invitation/icons";
import s from "./template.module.css";

/**
 * Urutan buka di CSS: tulisan dan jendela memudar (0 - 0,4 dtk), bukit turun sedikit,
 * lalu kabut warna kertas naik menutup layar (0,3 - 1,5 dtk). Sampul dilepas setelah layar tertutup,
 * dan di halaman pertama kabut itu menipis memperlihatkan foto.
 */
const OPEN_MS = 1600;

const HILL1 = "M0 126C60 98 110 106 160 118C220 132 262 90 322 94C360 97 386 110 400 116V260H0Z";
const HILL2 = "M0 152C50 132 100 134 150 148C200 162 250 136 300 132C350 128 380 142 400 148V260H0Z";
const HILL3 = "M0 184C70 158 120 170 180 186C240 202 290 168 340 164C370 162 390 170 400 174V260H0Z";
const HILL4 = "M0 214C40 198 90 196 140 208C200 222 260 206 310 198C350 192 380 200 400 206V260H0Z";
const HILL5 = "M0 242C60 226 120 230 170 240C230 252 300 234 400 238V260H0Z";

/** Pohon pelindung bertajuk payung (seperti sengon di kebun teh): batang kurus dan tajuk pipih berlapis. */
function ShadeTree({ x, y, k = 1 }: { x: number; y: number; k?: number }) {
  return (
    <g className={s.tree} transform={`translate(${x} ${y}) scale(${k})`}>
      <path className={s.trunk} d="M0 0V-22M0 -14l-5 -6M0 -17l4 -5" />
      <ellipse cx="0" cy="-24" rx="13" ry="3.6" />
      <ellipse cx="-4" cy="-27" rx="8" ry="2.8" />
      <ellipse cx="5" cy="-26.5" rx="7" ry="2.6" />
    </g>
  );
}

/**
 * Bukit teh berlapis. Setiap bukit diberi warna bergradasi dan barisan semak teh yang mengikuti lereng,
 * ditambah pohon pelindung, pondok kecil, dan jalan setapak. `tone` memilih warna (terang atau gelap).
 * `fit`: "slice" menjaga bentuk (untuk bingkai tegak), "none" meregang mengikuti kotak (untuk layar lebar
 * atau pita tipis). `id` membedakan pola SVG kalau komponen ini muncul lebih dari sekali.
 */
export function Hills({
  id,
  className,
  tone = "day",
  fit = "slice",
}: {
  id: string;
  className?: string;
  tone?: "day" | "deep";
  fit?: "slice" | "none";
}) {
  const bush = (n: number) => `${id}-bush${n}`;
  const grad = (n: number) => `${id}-g${n}`;
  return (
    <svg
      className={`${s.hills} ${className ?? ""}`}
      data-tone={tone}
      viewBox="0 0 400 260"
      preserveAspectRatio={fit === "slice" ? "xMidYMax slice" : "none"}
      aria-hidden="true"
    >
      <defs>
        {[1, 2, 3, 4].map((n) => (
          <linearGradient key={n} id={grad(n)} x1="0" y1="0" x2="0.15" y2="1">
            <stop offset="0" className={s[`stopTop${n}`]} />
            <stop offset="1" className={s[`stopBottom${n}`]} />
          </linearGradient>
        ))}
        {/* Barisan semak teh: dua baris berselang, tiap semak membulat dengan bayangan di bawahnya. */}
        {[
          { n: 1, t: "rotate(-3) scale(0.45)" },
          { n: 2, t: "rotate(4) scale(0.6)" },
          { n: 3, t: "rotate(-5) scale(0.85)" },
          { n: 4, t: "rotate(3) scale(1.1)" },
        ].map(({ n, t }) => (
          <pattern key={n} id={bush(n)} width="12" height="10" patternUnits="userSpaceOnUse" patternTransform={t}>
            <path d="M0 4.6C0 1.8 1.6 0.6 3 0.6S6 1.8 6 4.6M6 4.6C6 1.8 7.6 0.6 9 0.6S12 1.8 12 4.6" fill="#fff" fillOpacity="0.12" />
            <path d="M0 4.6H12" stroke="#000" strokeOpacity="0.2" strokeWidth="1" />
            <path d="M-3 9.6C-3 6.8 -1.4 5.6 0 5.6S3 6.8 3 9.6M3 9.6C3 6.8 4.6 5.6 6 5.6S9 6.8 9 9.6M9 9.6C9 6.8 10.6 5.6 12 5.6S15 6.8 15 9.6" fill="#fff" fillOpacity="0.12" />
            <path d="M0 9.6H12" stroke="#000" strokeOpacity="0.2" strokeWidth="1" />
          </pattern>
        ))}
      </defs>
      <path className={s.mountFar} d="M0 112L50 96L96 72L130 80L168 56L198 40L232 62L268 54L314 78L360 86L400 98V170H0Z" />
      <path className={s.mount} d="M0 124L40 112L80 100L122 84L160 96L206 74L250 92L300 86L346 102L400 110V170H0Z" />
      <g className={s.hill1}>
        <path d={HILL1} fill={`url(#${grad(1)})`} />
        <path d={HILL1} fill={`url(#${bush(1)})`} />
      </g>
      <g className={s.hill2}>
        <path d={HILL2} fill={`url(#${grad(2)})`} />
        <path d={HILL2} fill={`url(#${bush(2)})`} />
        <g className={s.hut} transform="translate(318 132)">
          <path d="M-7 0V-6H7V0Z" />
          <path className={s.hutRoof} d="M-9 -6L0 -12L9 -6Z" />
        </g>
      </g>
      <g className={s.trees}>
        <ShadeTree x={70} y={140} k={0.55} />
        <ShadeTree x={262} y={140} k={0.65} />
        <ShadeTree x={286} y={137} k={0.8} />
        <ShadeTree x={150} y={180} k={0.9} />
        <ShadeTree x={350} y={168} k={1} />
      </g>
      <g className={s.hill3}>
        <path d={HILL3} fill={`url(#${grad(3)})`} />
        <path d={HILL3} fill={`url(#${bush(3)})`} />
      </g>
      <g className={s.hill4}>
        <path d={HILL4} fill={`url(#${grad(4)})`} />
        <path d={HILL4} fill={`url(#${bush(4)})`} />
      </g>
      <path className={s.road} d="M176 262C190 248 236 244 244 228C252 214 222 210 238 200C248 194 262 192 270 186" />
      <path className={s.hill5} d={HILL5} />
    </svg>
  );
}

/** Kabut: beberapa pita lembut yang bergeser pelan ke samping. */
export function Mist({ className }: { className?: string }) {
  return (
    <div className={`${s.mist} ${className ?? ""}`} aria-hidden="true">
      <span className={s.mist1} />
      <span className={s.mist2} />
      <span className={s.mist3} />
    </div>
  );
}

/** Pucuk teh: dua daun dan satu kuncup. Dipakai di judul bagian dan hiasan sudut. */
export function Pucuk({ className }: { className?: string }) {
  return (
    <svg className={`${s.pucuk} ${className ?? ""}`} viewBox="0 0 64 56" aria-hidden="true">
      <path className={s.pucukStem} d="M32 54C32 40 31 28 33 14" />
      <path className={s.pucukLeaf} d="M32 40C22 40 10 34 6 22C18 20 28 26 32 40Z" />
      <path className={s.pucukLeaf} d="M32 34C40 32 52 24 56 12C44 12 34 20 32 34Z" />
      <path className={s.pucukBud} d="M33 18C29 12 30 6 34 2C38 7 37 13 33 18Z" />
      <path className={s.pucukVein} d="M32 40C24 36 16 30 10 23M32 34C40 28 47 21 52 14" />
    </svg>
  );
}

/**
 * Sampul: langit pagi, gunung jauh, bukit teh berlapis, dan kabut. Foto sampul tampil
 * di jendela pondok berbingkai kayu di tengah kebun.
 */
export function Cover({
  children,
  to,
  guest,
  photo,
}: {
  children: ReactNode;
  to: string;
  guest: string;
  photo?: string;
}) {
  const { opened, open } = useOpening();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    if (!opened) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = setTimeout(() => setGone(true), reduced ? 400 : OPEN_MS);
    return () => clearTimeout(id);
  }, [opened]);

  if (gone) return null;

  return (
    <section className={s.cover} data-opened={opened} aria-hidden={opened}>
      <div className={s.coverSky} aria-hidden="true">
        <span className={s.coverSun} />
      </div>
      <Hills id="kt-cover" className={`${s.coverHills} ${s.tall}`} />
      <Hills id="kt-cover-w" className={`${s.coverHills} ${s.wide}`} fit="none" />
      <Mist className={s.coverMist} />
      <div className={s.coverText}>
        {children}
        {photo ? (
          <div className={s.window}>
            <div className={s.windowGlass}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={photo} alt="" fetchPriority="high" />
            </div>
            <span className={s.windowSill} aria-hidden="true" />
          </div>
        ) : null}
        <div className={s.guestCard}>
          <p className={s.coverTo}>{to}</p>
          <p className={s.coverGuest}>{guest}</p>
        </div>
        <button type="button" className={`${s.button} ${s.coverButton}`} onClick={open} disabled={opened}>
          <IconEnvelope /> Buka undangan
        </button>
      </div>
      <div className={s.fog} aria-hidden="true" />
    </section>
  );
}

/** Halaman pertama: kabut menipis memperlihatkan foto, lalu nama dan tanggal muncul bergiliran. */
export function HeroStage({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  const { opened } = useOpening();
  return (
    <section id={id} className={className} data-opened={opened}>
      {children}
    </section>
  );
}
