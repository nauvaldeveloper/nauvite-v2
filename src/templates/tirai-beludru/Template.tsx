import { Cormorant_Garamond, Mulish, Pinyon_Script } from "next/font/google";
import type { ReactNode } from "react";
import b from "../panggung/base.module.css";
import { Backdrop, Frame, Framed, Scenery } from "../panggung/Framed";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Tirai Beludru: tirai disibak ke dua sisi, lampu panggung menyala, lalu foto tampak di bingkai emas. */

const script = Pinyon_Script({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Cormorant_Garamond({ preload: false, subsets: ["latin"], weight: ["500", "600"], variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/tirai-beludru";

/* eslint-disable @next/next/no-img-element */

const Curtain = ({ closed }: { closed?: boolean }) => (
  <div className={`${b.plate} ${s.curtain}`} data-closed={closed} aria-hidden="true">
    <div className={s.left}>
      <img src={`${DIR}/tirai-kiri.webp`} alt="" loading={closed ? "lazy" : undefined} />
    </div>
    <div className={s.right}>
      <img src={`${DIR}/tirai-kanan.webp`} alt="" loading={closed ? "lazy" : undefined} />
    </div>
    <img className={s.valance} src={`${DIR}/atas.webp`} alt="" loading={closed ? "lazy" : undefined} />
  </div>
);

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 4h18M5 4v16c3-2 5-7 5-16M19 4v16c-3-2-5-7-5-16" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "stack",
  and: "&",
  coverDate: true,
  button: "Sibak tirainya",
  icon: <Icon />,
  scene: (photo: ReactNode) => (
    <>
      <div className={s.inside}>
        <Scenery src={`${DIR}/panggung.webp`} />
        <span className={s.glow} aria-hidden="true" />
        <Framed photo={photo} src={`${DIR}/bingkai.webp`} />
      </div>
      <Curtain />
    </>
  ),
  frame: <Frame src={`${DIR}/bingkai.webp`} />,
  ornament: <img className={s.mark} src={`${DIR}/hiasan.webp`} alt="" loading="lazy" />,
  bandArt: <Backdrop kind="band" src={`${DIR}/panggung.webp`} />,
  giftArt: <img className={s.roses} src={`${DIR}/mawar.webp`} alt="" loading="lazy" />,
  footerArt: (
    <div className={s.footerArt} aria-hidden="true">
      <Curtain closed />
    </div>
  ),
  startDelay: 6800,
};

export default function TiraiBeludru(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
