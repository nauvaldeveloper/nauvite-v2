import type { ReactNode } from "react";
import { Marcellus, Mulish, Pinyon_Script } from "next/font/google";
import b from "../panggung/base.module.css";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";
import { Veil } from "./Veil";

/** Tema Tudung Pengantin: tudung tile menutupi foto, lalu tersingkap ke samping dan membingkainya. */

const script = Pinyon_Script({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Marcellus({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/tudung-pengantin";

/* eslint-disable @next/next/no-img-element */

const Scene = ({ photo }: { photo: ReactNode }) => (
  <div className={s.scene}>
    <div className={`${b.plate} ${s.cloth}`}>
      <img src={`${DIR}/kain.webp`} alt="" fetchPriority="high" />
    </div>
    <img className={`${s.corner} ${s.left}`} src={`${DIR}/bunga-kiri.webp`} alt="" />
    <img className={`${s.corner} ${s.right}`} src={`${DIR}/bunga-kanan.webp`} alt="" />
    <div className={s.rig}>
      <div className={s.photo}>{photo}</div>
      <img className={s.frame} src={`${DIR}/bingkai.webp`} alt="" />
      <Veil />
      <img className={s.crown} src={`${DIR}/mahkota.webp`} alt="" />
    </div>
  </div>
);

const Crown = () => <img className={s.mark} src={`${DIR}/mahkota.webp`} alt="" loading="lazy" />;

const IconVeil = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
    <path d="M12 3.500c-4.500 0-7 4-8 16.500 2.500.800 4-.800 5.500-1.500M12 3.500c4.500 0 7 4 8 16.500-2.500.800-4-.800-5.500-1.500M12 3.500c-1.500 3.500-2.300 8-2.500 15M12 3.500c1.500 3.500 2.300 8 2.500 15" />
  </svg>
);

const theme: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  coverDate: true,
  button: "Singkap tudungnya",
  icon: <IconVeil />,
  scene: (photo) => <Scene photo={photo} />,
  frame: (
    <>
      <img className={s.portraitFrame} src={`${DIR}/bingkai.webp`} alt="" loading="lazy" />
      <img className={s.portraitVeil} src={`${DIR}/tudung-buka.webp`} alt="" loading="lazy" />
      <img className={s.portraitCrown} src={`${DIR}/mahkota.webp`} alt="" loading="lazy" />
    </>
  ),
  ornament: <Crown />,
  bandArt: null,
  footerArt: (
    <div className={s.footerArt} aria-hidden="true">
      <div className={`${b.plate} ${s.cloth}`}>
        <img src={`${DIR}/kain.webp`} alt="" loading="lazy" />
      </div>
      <div className={s.footerVeil}>
        <img src={`${DIR}/tudung.webp`} alt="" loading="lazy" />
        <img className={s.crown} src={`${DIR}/mahkota.webp`} alt="" loading="lazy" />
      </div>
    </div>
  ),
  startDelay: 5600,
};

export default function TudungPengantin(props: TemplateProps) {
  return <Stage {...props} theme={theme} />;
}
