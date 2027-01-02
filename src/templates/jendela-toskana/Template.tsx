import { Gilda_Display, Mulish, Parisienne } from "next/font/google";
import type { ReactNode } from "react";
import b from "../panggung/base.module.css";
import { Backdrop, Falling, Frame } from "../panggung/Framed";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Jendela Toskana: dua daun jendela terbuka ke luar, pandangan mendekat, dan foto terlihat di dalam jendela. */

const script = Parisienne({ preload: false, subsets: ["latin"], weight: "400", variable: "--script" });
const serif = Gilda_Display({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/jendela-toskana";

/* eslint-disable @next/next/no-img-element */

const Window = ({ photo }: { photo: ReactNode }) => (
  <div className={`${b.plate} ${s.window}`}>
    <div className={s.opening}>
      <div className={s.photo}>{photo}</div>
      <span className={s.shade} aria-hidden="true" />
    </div>
    <img className={s.wall} src={`${DIR}/luar.webp`} alt="" fetchPriority="high" />
    <div className={s.shutters} aria-hidden="true">
      <img className={s.left} src={`${DIR}/daun-kiri.webp`} alt="" />
      <img className={s.right} src={`${DIR}/daun-kanan.webp`} alt="" />
    </div>
  </div>
);

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6 21V10a6 6 0 0 1 12 0v11M4 21h16M12 4v17M8.5 11h1M8.5 14.5h1M14.5 11h1M14.5 14.5h1" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${script.variable} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  button: "Buka jendelanya",
  icon: <Icon />,
  scene: (photo: ReactNode) => (
    <>
      <Window photo={photo} />
      <Falling count={9} />
    </>
  ),
  frame: <Frame src={`${DIR}/potret.webp`} />,
  ornament: <img className={s.mark} src={`${DIR}/bugenvil.webp`} alt="" loading="lazy" />,
  bandArt: <Backdrop kind="band" src={`${DIR}/bukit.webp`} />,
  footerArt: <Backdrop kind="footer" src={`${DIR}/bukit.webp`} />,
  startDelay: 6400,
};

export default function JendelaToskana(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
