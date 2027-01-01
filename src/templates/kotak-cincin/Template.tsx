import { Alex_Brush, Gilda_Display, Mulish } from "next/font/google";
import type { ReactNode } from "react";
import b from "../panggung/base.module.css";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Kotak Cincin: kotak beludru terbuka, cincinnya terlihat, foto pasangan ada di balik tutupnya. */

const script = Alex_Brush({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Gilda_Display({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/kotak-cincin";

/* eslint-disable @next/next/no-img-element */

const Box = ({ photo }: { photo: ReactNode }) => (
  <div className={`${b.plate} ${s.table}`}>
    <img src={`${DIR}/terbuka.webp`} alt="" />
    <div className={s.lid}>
      <img src={`${DIR}/tutup.webp`} alt="" />
      <div className={s.photo}>{photo}</div>
    </div>
    <span className={s.shine} aria-hidden="true" />
    <img className={s.closed} src={`${DIR}/tertutup.webp`} alt="" fetchPriority="high" />
    <img className={s.closedLid} src={`${DIR}/tutup-rapat.webp`} alt="" />
    <span className={s.glow} aria-hidden="true" />
    <span className={`${s.glint} ${s.glintLeft}`} aria-hidden="true" />
    <span className={`${s.glint} ${s.glintRight}`} aria-hidden="true" />
  </div>
);

const Petals = () => (
  <div className={s.petals} aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => (
      <i key={i} />
    ))}
  </div>
);

/** Dua cincin yang saling bertaut. */
const Rings = () => (
  <svg className={s.mark} viewBox="0 0 96 58" fill="none" aria-hidden="true">
    <g stroke="#a67c2e" strokeWidth="4.6">
      <circle cx="35" cy="32" r="21" />
      <path d="M44.5 15.1A21 21 0 1 1 42 46" />
    </g>
    <g stroke="#f1d898" strokeWidth="1.3">
      <path d="M17.5 24A19.5 19.5 0 0 1 36 12.5" />
      <path d="M58 12.7A19.5 19.5 0 0 1 79 24" />
    </g>
    <path d="M30 7.5 35 2l5 5.5-5 5.5z" fill="#fdf6e4" stroke="#a67c2e" strokeWidth="1.4" strokeLinejoin="round" />
  </svg>
);

const IconRing = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="15" r="6.5" />
    <path d="M9 3h6l1.5 2.5L12 8.5 7.5 5.5z" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "stack",
  and: "dan",
  coverDate: true,
  button: "Buka kotaknya",
  icon: <IconRing />,
  scene: (photo) => (
    <>
      <Box photo={photo} />
      <Petals />
    </>
  ),
  frame: null,
  ornament: <Rings />,
  bandArt: null,
  giftArt: <img className={s.gift} src={`${DIR}/kotak.webp`} alt="" loading="lazy" />,
  footerArt: (
    <div className={s.footerArt} aria-hidden="true">
      <div className={b.plate}>
        <img src={`${DIR}/tertutup.webp`} alt="" loading="lazy" />
      </div>
      <Petals />
    </div>
  ),
  startDelay: 7000,
};

export default function KotakCincin(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
