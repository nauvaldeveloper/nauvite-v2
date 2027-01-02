import { Mulish, Shippori_Mincho } from "next/font/google";
import type { ReactNode } from "react";
import b from "../panggung/base.module.css";
import { Backdrop, Falling, Frame, Framed, Scenery } from "../panggung/Framed";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Beranda Sakura: pintu kertas digeser, lalu pandangan masuk ke taman sakura sampai ke foto. */

const serif = Shippori_Mincho({ preload: false, subsets: ["latin"], weight: ["400", "500"], variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/beranda-sakura";

/* eslint-disable @next/next/no-img-element */

const Porch = () => (
  <div className={`${b.plate} ${s.porch}`} aria-hidden="true">
    <div className={s.doorway}>
      <img className={s.left} src={`${DIR}/pintu-kiri.webp`} alt="" />
      <img className={s.right} src={`${DIR}/pintu-kanan.webp`} alt="" />
    </div>
    <img className={s.facade} src={`${DIR}/luar.webp`} alt="" fetchPriority="high" />
  </div>
);

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 4h16v16H4zM12 4v16M4 9.5h16M4 14.5h16M8 4v16M16 4v16" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  button: "Geser pintunya",
  icon: <Icon />,
  scene: (photo: ReactNode) => (
    <>
      <div className={s.inside}>
        <Scenery src={`${DIR}/dalam.webp`} className={s.garden} />
        <span className={s.wash} aria-hidden="true" />
        <div className={s.arrive}>
          <Framed photo={photo} src={`${DIR}/bingkai.webp`} />
        </div>
      </div>
      <Porch />
      <Falling count={12} />
    </>
  ),
  frame: <Frame src={`${DIR}/bingkai.webp`} />,
  ornament: <img className={s.mark} src={`${DIR}/ranting.webp`} alt="" loading="lazy" />,
  bandArt: <Backdrop kind="band" src={`${DIR}/dalam.webp`} />,
  footerArt: (
    <>
      <Backdrop kind="footer" src={`${DIR}/dalam.webp`} />
      <Falling />
    </>
  ),
  startDelay: 6800,
};

export default function BerandaSakura(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
