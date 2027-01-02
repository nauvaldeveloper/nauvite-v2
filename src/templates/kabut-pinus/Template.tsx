import { Forum, Mulish } from "next/font/google";
import type { ReactNode } from "react";
import b from "../panggung/base.module.css";
import { Backdrop, Frame, Framed, Scenery } from "../panggung/Framed";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Kabut Pinus: kabut tersibak, pohon di kiri kanan terlewati, lalu foto tampak di gapura kayu. */

const serif = Forum({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/kabut-pinus";

/* eslint-disable @next/next/no-img-element */

const Fog = () => (
  <div className={s.fog} aria-hidden="true">
    <i />
    <i />
    <i />
  </div>
);

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 3l4 6h-2.5l3.5 5h-3l3.5 4.5h-11L10 14H7l3.5-5H8zM12 18.5V22" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${serif.variable} ${sans.variable}`,
  coverNames: "stack",
  and: "&",
  coverDate: true,
  button: "Masuk ke hutan",
  icon: <Icon />,
  scene: (photo: ReactNode) => (
    <>
      <Scenery src={`${DIR}/hutan.webp`} className={s.forest} />
      <span className={s.wash} aria-hidden="true" />
      <div className={s.arrive}>
        <Framed photo={photo} src={`${DIR}/bingkai.webp`} />
      </div>
      <Fog />
      <div className={`${b.plate} ${s.near}`} aria-hidden="true">
        <img src={`${DIR}/depan.webp`} alt="" />
      </div>
    </>
  ),
  frame: <Frame src={`${DIR}/bingkai.webp`} />,
  ornament: <img className={s.mark} src={`${DIR}/pakis.webp`} alt="" loading="lazy" />,
  bandArt: <Backdrop kind="band" src={`${DIR}/hutan.webp`} />,
  footerArt: <Backdrop kind="footer" src={`${DIR}/hutan.webp`} />,
  startDelay: 6400,
};

export default function KabutPinus(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
