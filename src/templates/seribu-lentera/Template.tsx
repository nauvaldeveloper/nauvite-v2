import { Marcellus, Mulish } from "next/font/google";
import type { CSSProperties, ReactNode } from "react";
import b from "../panggung/base.module.css";
import { Backdrop, Frame } from "../panggung/Framed";
import { Stage, type StageTheme } from "../panggung/Stage";
import type { TemplateProps } from "../types";
import manifest from "./manifest";
import s from "./template.module.css";

/** Tema Seribu Lentera: halaman istana yang gelap, lenteranya menyala satu per satu sampai fotonya terang. */

const serif = Marcellus({ preload: false, subsets: ["latin"], weight: "400", variable: "--display" });
const sans = Mulish({ preload: false, subsets: ["latin"], variable: "--sans" });

const DIR = "/templates/seribu-lentera";

/* eslint-disable @next/next/no-img-element */

/** Letak api lentera di gambar, dalam persen: kiri, atas, lalu besar cahayanya. */
const LIGHTS = [
  [18, 75.5, 15],
  [82, 75.5, 15],
  [11, 77.5, 13],
  [89, 77.5, 13],
  [14, 53, 13],
  [86.5, 52, 13],
  [7, 45, 15],
  [93, 45, 15],
  [17.5, 40.5, 10],
  [82.5, 40.5, 10],
  [12.3, 33.8, 14],
  [87.7, 33.8, 14],
  [5, 26, 15],
  [95, 26, 15],
  [18, 18.7, 15],
  [82, 18.7, 15],
];

const Court = ({ photo }: { photo: ReactNode }) => (
  <div className={`${b.plate} ${s.court}`}>
    <div className={s.gate}>
      <div className={s.photo}>{photo}</div>
      <span className={s.dusk} aria-hidden="true" />
    </div>
    <img className={s.layer} src={`${DIR}/gelap.webp`} alt="" />
    <img className={`${s.layer} ${s.lit}`} src={`${DIR}/terang.webp`} alt="" fetchPriority="high" />
    <div className={s.lights} aria-hidden="true">
      {LIGHTS.map(([x, y, r], i) => (
        <i key={i} style={{ "--x": `${x}%`, "--y": `${y}%`, "--r": `${r}%`, "--i": i } as CSSProperties} />
      ))}
    </div>
  </div>
);

const Icon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 2v3M9 7.5 12 5l3 2.5M7.5 8h9v9h-9zM9.5 17l1 3h3l1-3M12 11c1.2 1.3 1.2 3 0 3s-1.2-1.7 0-3z" />
  </svg>
);

const THEME: StageTheme = {
  manifest,
  className: `${s.theme} ${serif.variable} ${sans.variable}`,
  coverNames: "line",
  and: "&",
  button: "Nyalakan lenteranya",
  icon: <Icon />,
  scene: (photo: ReactNode) => <Court photo={photo} />,
  frame: <Frame src={`${DIR}/potret.webp`} />,
  ornament: <img className={s.mark} src={`${DIR}/lentera.webp`} alt="" loading="lazy" />,
  bandArt: <Backdrop kind="band" src={`${DIR}/terang.webp`} />,
  footerArt: <Backdrop kind="footer" src={`${DIR}/terang.webp`} />,
  startDelay: 6600,
};

export default function SeribuLentera(props: TemplateProps) {
  return <Stage {...props} theme={THEME} />;
}
